import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import { Prisma } from '@/src/generated/prisma/client';
import { NextResponse } from 'next/server';
import { unstable_rethrow } from 'next/navigation';

const VALID_CLASSES = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6'];
const VALID_TERMS = ['Term 1', 'Term 2', 'Term 3'];

const DEFAULT_LIMIT = 25;
const MAX_LIMIT = 100;

function positiveInteger(value: string | null): number | null {
  if (value === null || !/^[1-9]\d*$/.test(value)) {
    return null;
  }

  const parsed = Number(value);

  return Number.isSafeInteger(parsed) ? parsed : null;
}

export async function GET(request: Request) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Authentication required.' },
        { status: 401 }
      );
    }

    if (!['admin', 'bursar'].includes(session.user.role)) {
      return NextResponse.json(
        { error: 'You are not authorised to view fee payment history.' },
        { status: 403 }
      );
    }

    const { searchParams } = new URL(request.url);

    const studentIdValue = searchParams.get('studentId');
    const classValue = searchParams.get('class');
    const termValue = searchParams.get('term');
    const academicYearValue = searchParams.get('academicYear');
    const pageValue = searchParams.get('page');
    const limitValue = searchParams.get('limit');

    let studentId: number | undefined;
    let academicYear: number | undefined;

    if (studentIdValue !== null) {
      const parsed = positiveInteger(studentIdValue);

      if (parsed === null) {
        return NextResponse.json(
          { error: 'studentId must be a positive integer.' },
          { status: 400 }
        );
      }

      studentId = parsed;
    }

    if (
      classValue !== null &&
      !VALID_CLASSES.includes(classValue)
    ) {
      return NextResponse.json(
        { error: 'Invalid class filter.' },
        { status: 400 }
      );
    }

    if (
      termValue !== null &&
      !VALID_TERMS.includes(termValue)
    ) {
      return NextResponse.json(
        { error: 'Invalid term filter.' },
        { status: 400 }
      );
    }

    if (academicYearValue !== null) {
      if (!/^\d{4}$/.test(academicYearValue)) {
        return NextResponse.json(
          { error: 'academicYear must be a valid year.' },
          { status: 400 }
        );
      }

      academicYear = Number(academicYearValue);

      if (academicYear < 2000 || academicYear > 2100) {
        return NextResponse.json(
          { error: 'academicYear must be between 2000 and 2100.' },
          { status: 400 }
        );
      }
    }

    const page = pageValue === null ? 1 : positiveInteger(pageValue);

    if (page === null) {
      return NextResponse.json(
        { error: 'page must be a positive integer.' },
        { status: 400 }
      );
    }

    const limit = limitValue === null
      ? DEFAULT_LIMIT
      : positiveInteger(limitValue);

    if (limit === null || limit > MAX_LIMIT) {
      return NextResponse.json(
        { error: `limit must be between 1 and ${MAX_LIMIT}.` },
        { status: 400 }
      );
    }

    const where: Prisma.FeePaymentWhereInput = {
      ...(studentId !== undefined ? { studentId } : {}),
      ...(classValue !== null || termValue !== null || academicYear !== undefined
        ? {
            assessment: {
              is: {
                ...(classValue !== null ? { class: classValue } : {}),
                ...(termValue !== null ? { term: termValue } : {}),
                ...(academicYear !== undefined ? { academicYear } : {}),
              },
            },
          }
        : {}),
    };

    const [payments, total] = await Promise.all([
      prisma.feePayment.findMany({
        where,
        orderBy: [
          { date: 'desc' },
          { id: 'desc' },
        ],
        skip: (page - 1) * limit,
        take: limit,
        select: {
          id: true,
          amount: true,
          date: true,
          receiptNumber: true,
          student: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
            },
          },
          assessment: {
            select: {
              id: true,
              class: true,
              term: true,
              academicYear: true,
              amountDue: true,
            },
          },
        },
      }),
      prisma.feePayment.count({ where }),
    ]);

    const paymentGroups = payments.map((payment) => ({
      studentId: payment.student.id,
      assessmentId: payment.assessment.id,
    }));

    const uniqueGroups = Array.from(
      new Map(
        paymentGroups.map((group) => [
          `${group.studentId}:${group.assessmentId}`,
          group,
        ])
      ).values()
    );

    const totalsByAssessment = uniqueGroups.length > 0
      ? await prisma.feePayment.groupBy({
          by: ['studentId', 'assessmentId'],
          where: {
            OR: uniqueGroups,
          },
          _sum: {
            amount: true,
          },
        })
      : [];

    const paymentHistory = payments.map((payment) => {
      const groupTotal = totalsByAssessment.find(
        (item) =>
          item.studentId === payment.student.id &&
          item.assessmentId === payment.assessment.id
      );

      const amountPaid =
        groupTotal?._sum.amount ?? new Prisma.Decimal(0);

      const outstandingBalance =
        payment.assessment.amountDue.minus(amountPaid);

      return {
        id: payment.id,
        receiptNumber: payment.receiptNumber,
        date: payment.date,
        amount: payment.amount.toFixed(2),
        student: payment.student,
        assessment: {
          id: payment.assessment.id,
          class: payment.assessment.class,
          term: payment.assessment.term,
          academicYear: payment.assessment.academicYear,
          amountDue: payment.assessment.amountDue.toFixed(2),
        },
        balance: {
          amountPaid: amountPaid.toFixed(2),
          outstandingBalance: outstandingBalance.toFixed(2),
        },
      };
    });

    return NextResponse.json({
      payments: paymentHistory,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
      filters: {
        studentId: studentId ?? null,
        class: classValue,
        term: termValue,
        academicYear: academicYear ?? null,
      },
    });
  } catch (error: unknown) {
    unstable_rethrow(error);

    console.error('Fee payment history retrieval failed:', error);

    return NextResponse.json(
      { error: 'An unexpected error occurred while retrieving fee payment history.' },
      { status: 500 }
    );
  }
}