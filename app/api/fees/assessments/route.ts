import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import {
  AcademicCalendarWriteError,
  assertActiveAcademicPeriod,
} from '@/lib/academic-calendar';
import { Prisma } from '@/src/generated/prisma/client';
import { NextResponse } from 'next/server';
import { unstable_rethrow } from 'next/navigation';


const VALID_CLASSES = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6'];
const VALID_TERMS = ['Term 1', 'Term 2', 'Term 3'];

const MAX_ASSESSMENT_AMOUNT = 9999999999.99;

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
    value > MAX_ASSESSMENT_AMOUNT
  ) {
    return false;
  }

  // Reject scientific notation and amounts with more than two decimals.
  // String conversion also prevents floating-point arithmetic from
  // silently accepting unsupported decimal precision.
  return /^(?:0|[1-9]\d*)(?:\.\d{1,2})?$/.test(String(value));
}

function isPositiveInteger(value: unknown): value is number {
  return (
    typeof value === 'number' &&
    Number.isSafeInteger(value) &&
    value > 0
  );
}

function isUniqueConstraintError(error: unknown): boolean {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === 'P2002'
  );
}

function isForeignKeyConstraintError(error: unknown): boolean {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === 'P2003'
  );
}

async function hasFinanceAccess() {
  const session = await auth();

  if (!session?.user?.id) {
    return {
      authorised: false,
      status: 401,
      message: 'Authentication required.',
    };
  }

  if (!['admin', 'bursar'].includes(session.user.role)) {
    return {
      authorised: false,
      status: 403,
      message: 'You are not authorised to manage fee assessments.',
    };
  }

  return {
    authorised: true,
    status: 200,
    message: '',
  };
}

export async function GET(request: Request) {
  try {
    const access = await hasFinanceAccess();

    if (!access.authorised) {
      return NextResponse.json(
        { error: access.message },
        { status: access.status }
      );
    }

    const { searchParams } = new URL(request.url);
    const academicYearParam = searchParams.get('academicYear');
    const termParam = searchParams.get('term');

    let academicYear: number | undefined;

    if (academicYearParam !== null) {
      academicYear = Number(academicYearParam);

      if (
        !Number.isInteger(academicYear) ||
        academicYear < 2000 ||
        academicYear > 2100
      ) {
        return NextResponse.json(
          { error: 'academicYear must be a valid year between 2000 and 2100.' },
          { status: 400 }
        );
      }
    }

    if (termParam !== null && !VALID_TERMS.includes(termParam)) {
      return NextResponse.json(
        { error: 'term must be Term 1, Term 2 or Term 3.' },
        { status: 400 }
      );
    }

    const assessments = await prisma.feeAssessment.findMany({
      where: {
        ...(academicYear !== undefined ? { academicYear } : {}),
        ...(termParam !== null ? { term: termParam } : {}),
      },
      orderBy: [
        { academicYear: 'desc' },
        { class: 'asc' },
        { term: 'asc' },
      ],
      include: {
        _count: {
          select: {
            payments: true,
          },
        },
      },
    });

    return NextResponse.json({
      assessments: assessments.map((assessment) => ({
        id: assessment.id,
        class: assessment.class,
        term: assessment.term,
        academicYear: assessment.academicYear,
        amountDue: assessment.amountDue.toFixed(2),
        paymentCount: assessment._count.payments,
      })),
      total: assessments.length,
    });
  } catch (error: unknown) {
    unstable_rethrow(error);
    console.error('Fee assessment retrieval failed:', error);

    return NextResponse.json(
      { error: 'An unexpected error occurred while retrieving fee assessments.' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const access = await hasFinanceAccess();

    if (!access.authorised) {
      return NextResponse.json(
        { error: access.message },
        { status: access.status }
      );
    }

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

    const className = body.class;
    const term = body.term;
    const academicYear = body.academic_year;
    const amountDue = body.amount_due;

    if (
      typeof className !== 'string' ||
      !VALID_CLASSES.includes(className)
    ) {
      return NextResponse.json(
        { error: 'class must be one of S1, S2, S3, S4, S5 or S6.' },
        { status: 400 }
      );
    }

    if (
      typeof term !== 'string' ||
      !VALID_TERMS.includes(term)
    ) {
      return NextResponse.json(
        { error: 'term must be Term 1, Term 2 or Term 3.' },
        { status: 400 }
      );
    }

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

    if (!isValidAmount(amountDue)) {
      return NextResponse.json(
        {
          error:
            'amount_due must be positive, have no more than two decimal places, and not exceed 9,999,999,999.99.',
        },
        { status: 400 }
      );
    }

    const decimalAmount = new Prisma.Decimal(String(amountDue));

    const assessment = await prisma.$transaction(async (transaction) => {
      await assertActiveAcademicPeriod(transaction, academicYear, term);

      return transaction.feeAssessment.create({
        data: {
          class: className,
          term,
          academicYear,
          amountDue: decimalAmount,
        },
      });
    });

    return NextResponse.json(
      {
        message: 'Fee assessment created successfully.',
        assessment: {
          id: assessment.id,
          class: assessment.class,
          term: assessment.term,
          academicYear: assessment.academicYear,
          amountDue: assessment.amountDue.toFixed(2),
        },
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    unstable_rethrow(error);

    if (error instanceof AcademicCalendarWriteError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status }
      );
    }

    if (isUniqueConstraintError(error)) {
      return NextResponse.json(
        {
          error:
            'A fee assessment already exists for this class, term and academic year.',
        },
        { status: 409 }
      );
    }

    console.error('Fee assessment creation failed:', error);

    return NextResponse.json(
      { error: 'An unexpected error occurred while creating the fee assessment.' },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const access = await hasFinanceAccess();

    if (!access.authorised) {
      return NextResponse.json(
        { error: access.message },
        { status: access.status }
      );
    }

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

    const id = body.id;
    const className = body.class;
    const term = body.term;
    const academicYear = body.academic_year;
    const amountDue = body.amount_due;

    if (!isPositiveInteger(id)) {
      return NextResponse.json(
        { error: 'A valid fee assessment ID is required.' },
        { status: 400 }
      );
    }

    if (
      typeof className !== 'string' ||
      !VALID_CLASSES.includes(className)
    ) {
      return NextResponse.json(
        { error: 'class must be one of S1, S2, S3, S4, S5 or S6.' },
        { status: 400 }
      );
    }

    if (typeof term !== 'string' || !VALID_TERMS.includes(term)) {
      return NextResponse.json(
        { error: 'term must be Term 1, Term 2 or Term 3.' },
        { status: 400 }
      );
    }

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

    if (!isValidAmount(amountDue)) {
      return NextResponse.json(
        {
          error:
            'amount_due must be positive, have no more than two decimal places, and not exceed 9,999,999,999.99.',
        },
        { status: 400 }
      );
    }

    const assessment = await prisma.$transaction(async (transaction) => {
      const existing = await transaction.feeAssessment.findUnique({
        where: { id },
        select: {
          id: true,
          class: true,
          term: true,
          academicYear: true,
          _count: { select: { payments: true } },
        },
      });

      if (!existing) {
        return { kind: 'not-found' as const };
      }

      if (
        existing._count.payments > 0 &&
        (
          className !== existing.class ||
          term !== existing.term ||
          academicYear !== existing.academicYear
        )
      ) {
        return { kind: 'has-payments' as const };
      }

      await assertActiveAcademicPeriod(
        transaction,
        existing.academicYear,
        existing.term
      );
      await assertActiveAcademicPeriod(transaction, academicYear, term);

      const updated = await transaction.feeAssessment.update({
        where: { id },
        data: {
          class: className,
          term,
          academicYear,
          amountDue: new Prisma.Decimal(String(amountDue)),
        },
      });

      return { kind: 'updated' as const, assessment: updated };
    });

    if (assessment.kind === 'not-found') {
      return NextResponse.json(
        { error: 'Fee assessment not found.' },
        { status: 404 }
      );
    }

    if (assessment.kind === 'has-payments') {
      return NextResponse.json(
        {
          error:
            'Class, term and academic year cannot be changed after payments have been recorded. The amount may still be edited.',
        },
        { status: 409 }
      );
    }

    return NextResponse.json({
      message: 'Fee assessment updated successfully.',
      assessment: {
        id: assessment.assessment.id,
        class: assessment.assessment.class,
        term: assessment.assessment.term,
        academicYear: assessment.assessment.academicYear,
        amountDue: assessment.assessment.amountDue.toFixed(2),
      },
    });
  } catch (error: unknown) {
    unstable_rethrow(error);

    if (error instanceof AcademicCalendarWriteError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status }
      );
    }

    if (isUniqueConstraintError(error)) {
      return NextResponse.json(
        {
          error:
            'A fee assessment already exists for this class, term and academic year.',
        },
        { status: 409 }
      );
    }

    console.error('Fee assessment update failed:', error);

    return NextResponse.json(
      { error: 'An unexpected error occurred while updating the fee assessment.' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const access = await hasFinanceAccess();

    if (!access.authorised) {
      return NextResponse.json(
        { error: access.message },
        { status: access.status }
      );
    }

    const id = Number(new URL(request.url).searchParams.get('id'));

    if (!Number.isSafeInteger(id) || id <= 0) {
      return NextResponse.json(
        { error: 'A valid fee assessment ID is required.' },
        { status: 400 }
      );
    }

    const result = await prisma.$transaction(async (transaction) => {
      const assessment = await transaction.feeAssessment.findUnique({
        where: { id },
        select: {
          id: true,
          _count: { select: { payments: true } },
        },
      });

      if (!assessment) {
        return 'not-found';
      }

      if (assessment._count.payments > 0) {
        return 'has-payments';
      }

      await transaction.feeAssessment.delete({ where: { id } });

      return 'deleted';
    });

    if (result === 'not-found') {
      return NextResponse.json(
        { error: 'Fee assessment not found.' },
        { status: 404 }
      );
    }

    if (result === 'has-payments') {
      return NextResponse.json(
        {
          error:
            'This fee assessment cannot be deleted because payments have been recorded against it.',
        },
        { status: 409 }
      );
    }

    return NextResponse.json({
      message: 'Fee assessment deleted successfully.',
    });
  } catch (error: unknown) {
    unstable_rethrow(error);

    if (isForeignKeyConstraintError(error)) {
      return NextResponse.json(
        {
          error:
            'This fee assessment cannot be deleted because payments have been recorded against it.',
        },
        { status: 409 }
      );
    }

    console.error('Fee assessment deletion failed:', error);

    return NextResponse.json(
      { error: 'An unexpected error occurred while deleting the fee assessment.' },
      { status: 500 }
    );
  }
}
