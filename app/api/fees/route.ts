import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import {
  AcademicCalendarWriteError,
  assertActiveAcademicPeriod,
} from '@/lib/academic-calendar';
import { Prisma } from '@/src/generated/prisma/client';
import { NextResponse } from 'next/server';


const VALID_TERMS = ['Term 1', 'Term 2', 'Term 3'];

const MAX_PAYMENT_AMOUNT = 9999999999.99;

type PaymentPayload = {
  student_id?: unknown;
  amount?: unknown;
  receipt_number?: unknown;
  term?: unknown;
  academic_year?: unknown;
  date?: unknown;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value)
  );
}

function isValidAmount(value: unknown): value is number {
  if (
    typeof value !== 'number' ||
    !Number.isFinite(value) ||
    value <= 0 ||
    value > MAX_PAYMENT_AMOUNT
  ) {
    return false;
  }

  return /^\d+(?:\.\d{1,2})?$/.test(value.toString());
}

function isValidDate(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const parsed = new Date(`${value}T12:00:00.000Z`);

  return (
    !Number.isNaN(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === value
  );
}

async function getPaymentBalance(
  studentId: number,
  assessmentId: number
) {
  const [assessment, paymentTotal] = await Promise.all([
    prisma.feeAssessment.findUnique({
      where: { id: assessmentId },
      select: {
        id: true,
        class: true,
        term: true,
        academicYear: true,
        amountDue: true,
      },
    }),

    prisma.feePayment.aggregate({
      where: {
        studentId,
        assessmentId,
      },
      _sum: {
        amount: true,
      },
    }),
  ]);

  if (!assessment) {
    throw new Error('Fee assessment not found while calculating balance.');
  }

  const amountPaid =
    paymentTotal._sum.amount ?? new Prisma.Decimal(0);

  const outstandingBalance = assessment.amountDue.minus(amountPaid);

  return {
    assessment: {
      id: assessment.id,
      class: assessment.class,
      term: assessment.term,
      academicYear: assessment.academicYear,
      amountDue: assessment.amountDue.toFixed(2),
    },
    amountPaid: amountPaid.toFixed(2),
    outstandingBalance: outstandingBalance.toFixed(2),
  };
}

function isUniqueConstraintError(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    error.code === 'P2002'
  );
}

export async function POST(request: Request) {
  let submittedStudentId: number | undefined;
  let submittedAmount: Prisma.Decimal | undefined;
  let submittedReceiptNumber: string | undefined;
  let submittedAssessmentId: number | undefined;
  let submittedDate: Date | undefined;

  try {
    // 1. Authenticate the user.
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Authentication required.' },
        { status: 401 }
      );
    }

    // 2. Authorise finance roles only.
    if (!['admin', 'bursar'].includes(session.user.role)) {
      return NextResponse.json(
        { error: 'You are not authorised to record fee payments.' },
        { status: 403 }
      );
    }

    // 3. Parse request JSON.
    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: 'Request body must contain valid JSON.' },
        { status: 400 }
      );
    }

    if (!isRecord(body)) {
      return NextResponse.json(
        { error: 'Invalid request body.' },
        { status: 400 }
      );
    }

    const payload = body as PaymentPayload;

    // 4. Validate student ID.
    const studentId = payload.student_id;

    if (
      typeof studentId !== 'number' ||
      !Number.isSafeInteger(studentId) ||
      studentId <= 0
    ) {
      return NextResponse.json(
        { error: 'student_id must be a positive integer.' },
        { status: 400 }
      );
    }

    // 5. Validate payment amount.
    const amount = payload.amount;

    if (!isValidAmount(amount)) {
      return NextResponse.json(
        {
          error:
            'amount must be positive, have no more than two decimal places, and not exceed 9,999,999,999.99.',
        },
        { status: 400 }
      );
    }

    // 6. Validate receipt number.
    const receiptNumber =
      typeof payload.receipt_number === 'string'
        ? payload.receipt_number.trim()
        : '';

    if (!receiptNumber || receiptNumber.length > 100) {
      return NextResponse.json(
        {
          error:
            'A valid receipt_number is required (maximum 100 characters).',
        },
        { status: 400 }
      );
    }

    // 7. Validate academic term.
    if (
      typeof payload.term !== 'string' ||
      !VALID_TERMS.includes(payload.term)
    ) {
      return NextResponse.json(
        { error: 'term must be Term 1, Term 2 or Term 3.' },
        { status: 400 }
      );
    }

    // 8. Validate academic year.
    const academicYear = payload.academic_year;

    if (
      typeof academicYear !== 'number' ||
      !Number.isInteger(academicYear) ||
      academicYear < 2000 ||
      academicYear > 2100
    ) {
      return NextResponse.json(
        { error: 'academic_year must be a valid year between 2000 and 2100.' },
        { status: 400 }
      );
    }

    // 9. Validate payment date.
    if (!isValidDate(payload.date)) {
      return NextResponse.json(
        { error: 'date must be a valid date in YYYY-MM-DD format.' },
        { status: 400 }
      );
    }

    const paymentDate = new Date(`${payload.date}T12:00:00.000Z`);
    const decimalAmount = new Prisma.Decimal(amount);

    submittedStudentId = studentId;
    submittedAmount = decimalAmount;
    submittedReceiptNumber = receiptNumber;
    submittedDate = paymentDate;

    // 10. Find the student and retrieve their class.
    const student = await prisma.student.findUnique({
      where: { id: studentId },
      select: {
        id: true,
        class: true,
        isArchived: true,
      },
    });

    if (!student) {
      return NextResponse.json(
        { error: 'Student not found.' },
        { status: 404 }
      );
    }

    if (student.isArchived) {
      return NextResponse.json(
        { error: 'Payments cannot be recorded for archived students.' },
        { status: 409 }
      );
    }

    // 11. Find the matching fee assessment.
    const assessment = await prisma.feeAssessment.findUnique({
      where: {
        class_term_academicYear: {
          class: student.class,
          term: payload.term,
          academicYear,
        },
      },
    });

    if (!assessment) {
      return NextResponse.json(
        {
          error:
            `No fee assessment exists for class ${student.class}, ${payload.term}, academic year ${academicYear}.`,
        },
        { status: 404 }
      );
    }

    submittedAssessmentId = assessment.id;

    // 12. Check whether the receipt number already exists.
    const existingPayment = await prisma.feePayment.findUnique({
      where: { receiptNumber },
    });

    if (existingPayment) {
      const isIdenticalPayment =
        existingPayment.studentId === studentId &&
        existingPayment.assessmentId === assessment.id &&
        existingPayment.amount.equals(decimalAmount) &&
        existingPayment.date.getTime() === paymentDate.getTime();

      if (isIdenticalPayment) {
        const balance = await getPaymentBalance(
          studentId,
          assessment.id
        );

        return NextResponse.json(
          {
            message: 'This payment has already been recorded.',
            payment: existingPayment,
            balance,
            idempotentReplay: true,
          },
          { status: 200 }
        );
      }

      return NextResponse.json(
        {
          error:
            'This receipt number has already been used for a different payment.',
        },
        { status: 409 }
      );
    }

    // 13. Create the payment and calculate the balance.
    const result = await prisma.$transaction(async (transaction) => {
      await assertActiveAcademicPeriod(
        transaction,
        assessment.academicYear,
        assessment.term
      );

      const payment = await transaction.feePayment.create({
        data: {
          studentId,
          assessmentId: assessment.id,
          amount: decimalAmount,
          receiptNumber,
          date: paymentDate,
        },
      });

      const paymentTotal = await transaction.feePayment.aggregate({
        where: {
          studentId,
          assessmentId: assessment.id,
        },
        _sum: {
          amount: true,
        },
      });

      const amountPaid =
        paymentTotal._sum.amount ?? new Prisma.Decimal(0);

      const outstandingBalance = assessment.amountDue.minus(amountPaid);

      return {
        payment,
        balance: {
          assessment: {
            id: assessment.id,
            class: assessment.class,
            term: assessment.term,
            academicYear: assessment.academicYear,
            amountDue: assessment.amountDue.toFixed(2),
          },
          amountPaid: amountPaid.toFixed(2),
          outstandingBalance: outstandingBalance.toFixed(2),
        },
      };
    });

    return NextResponse.json(
      {
        message: 'Fee payment recorded successfully.',
        payment: result.payment,
        balance: result.balance,
        idempotentReplay: false,
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    if (error instanceof AcademicCalendarWriteError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status }
      );
    }

    // 14. Handle simultaneous duplicate receipt submissions.
    if (
      isUniqueConstraintError(error) &&
      submittedReceiptNumber !== undefined
    ) {
      try {
        const existingPayment = await prisma.feePayment.findUnique({
          where: { receiptNumber: submittedReceiptNumber },
        });

        if (existingPayment) {
          const isIdenticalPayment =
            existingPayment.studentId === submittedStudentId &&
            existingPayment.assessmentId === submittedAssessmentId &&
            submittedAmount !== undefined &&
            existingPayment.amount.equals(submittedAmount) &&
            submittedDate !== undefined &&
            existingPayment.date.getTime() === submittedDate.getTime();

          if (isIdenticalPayment && submittedAssessmentId !== undefined) {
            const balance = await getPaymentBalance(
              existingPayment.studentId,
              submittedAssessmentId
            );

            return NextResponse.json(
              {
                message: 'This payment has already been recorded.',
                payment: existingPayment,
                balance,
                idempotentReplay: true,
              },
              { status: 200 }
            );
          }

          return NextResponse.json(
            {
              error:
                'This receipt number has already been used for a different payment.',
            },
            { status: 409 }
          );
        }
      } catch (lookupError) {
        console.error(
          'Could not retrieve the existing fee payment:',
          lookupError
        );
      }
    }

    console.error('Fee payment creation failed:', error);

    return NextResponse.json(
      {
        error:
          'An unexpected error occurred while recording the payment.',
      },
      { status: 500 }
    );
  }
}