import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import {
  AcademicCalendarWriteError,
  assertActiveAcademicPeriod,
} from '@/lib/academic-calendar';
import { Prisma } from '@/src/generated/prisma/client';
import { NextResponse } from 'next/server';
import { unstable_rethrow } from 'next/navigation';

function authenticatedUserId(value: unknown): number | null {
  const userId = typeof value === 'string' ? Number(value) : value;

  if (
    typeof userId !== 'number' ||
    !Number.isSafeInteger(userId) ||
    userId <= 0
  ) {
    return null;
  }

  return userId;
}

function positiveInteger(value: unknown): number | null {
  if (
    typeof value !== 'number' ||
    !Number.isSafeInteger(value) ||
    value <= 0
  ) {
    return null;
  }

  return value;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value)
  );
}

function isUniqueConstraintError(error: unknown): boolean {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === 'P2002'
  );
}

async function getAuthorizedAssessment(
  assessmentId: number,
  userId: number,
  role: string
) {
  return prisma.assessment.findFirst({
    where: {
      id: assessmentId,
      ...(role === 'teacher'
        ? {
            assignment: {
              teacherId: userId,
            },
          }
        : {}),
    },
    include: {
      assignment: {
        select: {
          id: true,
          teacherId: true,
          class: true,
          stream: true,
          subject: true,
        },
      },
      gradingScale: {
        include: {
          gradeBands: {
            orderBy: {
              minimumPercent: 'asc',
            },
          },
        },
      },
    },
  });
}

function calculateGrade(
  score: number,
  maxScore: number,
  bands: {
    grade: string;
    minimumPercent: Prisma.Decimal;
    maximumPercent: Prisma.Decimal;
    remark: string;
  }[]
) {
  const percentage = new Prisma.Decimal(score)
    .mul(100)
    .div(maxScore);

  const band = bands.find(
    (item) =>
      percentage.gte(item.minimumPercent) &&
      percentage.lte(item.maximumPercent)
  );

  if (!band) {
    return null;
  }

  return {
    percentage: percentage.toDecimalPlaces(2).toFixed(2),
    grade: band.grade,
    remark: band.remark,
  };
}

async function getAuthenticatedUser() {
  const session = await auth();

  if (!session?.user?.id) {
    return {
      error: NextResponse.json(
        { error: 'Authentication required.' },
        { status: 401 }
      ),
    };
  }

  const role = String(session.user.role ?? '')
    .trim()
    .toLowerCase();

  if (!['admin', 'teacher'].includes(role)) {
    return {
      error: NextResponse.json(
        { error: 'You are not authorised to manage academic marks.' },
        { status: 403 }
      ),
    };
  }

  const userId = authenticatedUserId(session.user.id);

  if (userId === null) {
    return {
      error: NextResponse.json(
        { error: 'Invalid authenticated user.' },
        { status: 401 }
      ),
    };
  }

  return { userId, role };
}

export async function GET(request: Request) {
  try {
    const user = await getAuthenticatedUser();

    if ('error' in user) {
      return user.error;
    }

    const url = new URL(request.url);
    const assessmentId = positiveInteger(
      Number(url.searchParams.get('assessmentId'))
    );

    if (assessmentId === null) {
      return NextResponse.json(
        { error: 'A valid assessment ID is required.' },
        { status: 400 }
      );
    }

    const assessment = await getAuthorizedAssessment(
      assessmentId,
      user.userId,
      user.role
    );

    if (!assessment) {
      return NextResponse.json(
        { error: 'Assessment not found or access denied.' },
        { status: 404 }
      );
    }

    const students = await prisma.student.findMany({
      where: {
        class: assessment.assignment.class,
        stream: assessment.assignment.stream,
        isArchived: false,
      },
      orderBy: [
        { firstName: 'asc' },
        { lastName: 'asc' },
      ],
      select: {
        id: true,
        firstName: true,
        lastName: true,
        class: true,
        stream: true,
        marks: {
          where: {
            assessmentId: assessment.id,
          },
          select: {
            id: true,
            score: true,
            grade: true,
          },
        },
      },
    });

    const result = students.map((student) => {
      const mark = student.marks[0] ?? null;

      const calculated = mark
        ? calculateGrade(
            mark.score,
            assessment.maxScore,
            assessment.gradingScale.gradeBands
          )
        : null;

      return {
        id: student.id,
        firstName: student.firstName,
        lastName: student.lastName,
        class: student.class,
        stream: student.stream,
        mark: mark
          ? {
              id: mark.id,
              score: mark.score,
              grade: mark.grade,
              percentage: calculated?.percentage ?? null,
              remark: calculated?.remark ?? null,
            }
          : null,
      };
    });

    return NextResponse.json({
      assessment: {
        id: assessment.id,
        name: assessment.name,
        term: assessment.term,
        academicYear: assessment.academicYear,
        maxScore: assessment.maxScore,
        assignment: assessment.assignment,
        gradingScale: {
          id: assessment.gradingScale.id,
          name: assessment.gradingScale.name,
          gradeBands: assessment.gradingScale.gradeBands.map(
            (band) => ({
              grade: band.grade,
              minimumPercent: band.minimumPercent.toFixed(2),
              maximumPercent: band.maximumPercent.toFixed(2),
              remark: band.remark,
            })
          ),
        },
      },
      students: result,
      total: result.length,
      marksEntered: result.filter((student) => student.mark !== null)
        .length,
    });
  } catch (error: unknown) {
    unstable_rethrow(error);

    console.error('Academic marks retrieval failed:', error);

    return NextResponse.json(
      { error: 'An unexpected error occurred while retrieving marks.' },
      { status: 500 }
    );
  }
}

async function saveMark(
  request: Request,
  operation: 'create' | 'update'
) {
  try {
    const user = await getAuthenticatedUser();

    if ('error' in user) {
      return user.error;
    }

    if (user.role !== 'teacher') {
      return NextResponse.json(
        { error: 'Only teachers can create or update student marks.' },
        { status: 403 }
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

    const assessmentId = positiveInteger(body.assessmentId);
    const studentId = positiveInteger(body.studentId);
    const score = body.score;

    if (assessmentId === null || studentId === null) {
      return NextResponse.json(
        { error: 'Valid assessment and student IDs are required.' },
        { status: 400 }
      );
    }

    if (
      typeof score !== 'number' ||
      !Number.isSafeInteger(score) ||
      score < 0
    ) {
      return NextResponse.json(
        { error: 'Score must be a non-negative whole number.' },
        { status: 400 }
      );
    }

    const assessment = await getAuthorizedAssessment(
      assessmentId,
      user.userId,
      user.role
    );

    if (!assessment) {
      return NextResponse.json(
        { error: 'Assessment not found or access denied.' },
        { status: 404 }
      );
    }

    if (assessment.maxScore < 1 || assessment.maxScore > 100) {
      return NextResponse.json(
        { error: 'The assessment has an invalid maximum score.' },
        { status: 400 }
      );
    }

    if (score > assessment.maxScore) {
      return NextResponse.json(
        {
          error: `Score cannot exceed the assessment maximum of ${assessment.maxScore}.`,
        },
        { status: 400 }
      );
    }

    const student = await prisma.student.findFirst({
      where: {
        id: studentId,
        class: assessment.assignment.class,
        stream: assessment.assignment.stream,
        isArchived: false,
      },
      select: {
        id: true,
      },
    });

    if (!student) {
      return NextResponse.json(
        {
          error:
            'The student is not active or does not belong to this assessment class and stream.',
        },
        { status: 404 }
      );
    }

    const calculated = calculateGrade(
      score,
      assessment.maxScore,
      assessment.gradingScale.gradeBands
    );

    if (!calculated) {
      return NextResponse.json(
        {
          error:
            'The grading scale does not cover this score. Ask an administrator to review the grading scale.',
        },
        { status: 400 }
      );
    }

    const existingMark = await prisma.mark.findFirst({
      where: {
        assessmentId: assessment.id,
        studentId: student.id,
      },
      select: {
        id: true,
      },
    });

    if (operation === 'create' && existingMark) {
      return NextResponse.json(
        {
          error:
            'A mark already exists for this student and assessment. Use the update operation instead.',
        },
        { status: 409 }
      );
    }

    if (operation === 'update' && !existingMark) {
      return NextResponse.json(
        {
          error:
            'No existing mark was found for this student and assessment.',
        },
        { status: 404 }
      );
    }

    const markData = {
      subject: assessment.assignment.subject,
      term: assessment.term,
      academicYear: assessment.academicYear,
      score,
      grade: calculated.grade,
    };

    const mark = await prisma.$transaction(async (transaction) => {
      await assertActiveAcademicPeriod(
        transaction,
        assessment.academicYear,
        assessment.term
      );

      return operation === 'create'
        ? await transaction.mark.create({
            data: {
              studentId: student.id,
              assessmentId: assessment.id,
              ...markData,
            },
          })
        : await transaction.mark.update({
            where: {
              id: existingMark!.id,
            },
            data: markData,
          });
    });

    return NextResponse.json(
      {
        message:
          operation === 'create'
            ? 'Student mark entered successfully.'
            : 'Student mark updated successfully.',
        mark: {
          id: mark.id,
          studentId: mark.studentId,
          assessmentId: mark.assessmentId,
          subject: mark.subject,
          term: mark.term,
          academicYear: mark.academicYear,
          score: mark.score,
          maxScore: assessment.maxScore,
          percentage: calculated.percentage,
          grade: calculated.grade,
          remark: calculated.remark,
        },
      },
      { status: operation === 'create' ? 201 : 200 }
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
            'A mark already exists for this student and assessment.',
        },
        { status: 409 }
      );
    }

    console.error('Academic mark saving failed:', error);

    return NextResponse.json(
      { error: 'An unexpected error occurred while saving the mark.' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  return saveMark(request, 'create');
}

export async function PUT(request: Request) {
  return saveMark(request, 'update');
}
