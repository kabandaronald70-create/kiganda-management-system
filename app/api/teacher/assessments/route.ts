import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import {
  AcademicCalendarWriteError,
  assertActiveAcademicPeriod,
} from '@/lib/academic-calendar';
import { Prisma } from '@/src/generated/prisma/client';
import { NextResponse } from 'next/server';
import { unstable_rethrow } from 'next/navigation';

const VALID_TERMS = ['Term 1', 'Term 2', 'Term 3'];

function isRecord(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value)
  );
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

function isUniqueConstraintError(error: unknown): boolean {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === 'P2002'
  );
}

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

export async function GET(request: Request) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Authentication required.' },
        { status: 401 }
      );
    }

    const role = String(session.user.role ?? '').trim().toLowerCase();

    if (!['admin', 'teacher'].includes(role)) {
      return NextResponse.json(
        { error: 'You are not authorised to view academic assessments.' },
        { status: 403 }
      );
    }

    const userId = authenticatedUserId(session.user.id);

    if (userId === null) {
      return NextResponse.json(
        { error: 'Invalid authenticated user.' },
        { status: 401 }
      );
    }

    const url = new URL(request.url);
    const academicYearParam = url.searchParams.get('academicYear');
    const termParam = url.searchParams.get('term');

    let academicYearFilter: number | undefined;

    if (academicYearParam !== null) {
      academicYearFilter = Number(academicYearParam);

      if (
        !Number.isSafeInteger(academicYearFilter) ||
        academicYearFilter < 2000 ||
        academicYearFilter > 2100
      ) {
        return NextResponse.json(
          { error: 'Select a valid academic year.' },
          { status: 400 }
        );
      }
    }

    if (termParam !== null && !VALID_TERMS.includes(termParam)) {
      return NextResponse.json(
        { error: 'Select a valid academic term.' },
        { status: 400 }
      );
    }

    const assessments = await prisma.assessment.findMany({
      where: {
        ...(role === 'teacher'
          ? {
              assignment: {
                teacherId: userId,
              },
            }
          : {}),
        ...(academicYearFilter !== undefined
          ? { academicYear: academicYearFilter }
          : {}),
        ...(termParam ? { term: termParam } : {}),
      },
      orderBy: [
        { academicYear: 'desc' },
        { term: 'asc' },
        { createdAt: 'desc' },
      ],
      include: {
        assignment: {
          select: {
            id: true,
            teacherId: true,
            class: true,
            stream: true,
            subject: true,
            teacher: {
              select: {
                id: true,
                email: true,
              },
            },
          },
        },
        gradingScale: {
          select: {
            id: true,
            name: true,
            gradeBands: {
              orderBy: {
                minimumPercent: 'asc',
              },
              select: {
                grade: true,
                minimumPercent: true,
                maximumPercent: true,
                remark: true,
              },
            },
          },
        },
        _count: {
          select: {
            marks: true,
          },
        },
      },
    });

    return NextResponse.json({
      assessments: assessments.map((assessment) => ({
        id: assessment.id,
        name: assessment.name,
        term: assessment.term,
        academicYear: assessment.academicYear,
        maxScore: assessment.maxScore,
        createdAt: assessment.createdAt,
        updatedAt: assessment.updatedAt,
        assignment: assessment.assignment,
        gradingScale: {
          id: assessment.gradingScale.id,
          name: assessment.gradingScale.name,
          gradeBands: assessment.gradingScale.gradeBands.map((band) => ({
            grade: band.grade,
            minimumPercent: band.minimumPercent.toFixed(2),
            maximumPercent: band.maximumPercent.toFixed(2),
            remark: band.remark,
          })),
        },
        markCount: assessment._count.marks,
      })),
      total: assessments.length,
    });
  } catch (error: unknown) {
    unstable_rethrow(error);

    console.error('Academic assessment retrieval failed:', error);

    return NextResponse.json(
      { error: 'An unexpected error occurred while retrieving assessments.' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Authentication required.' },
        { status: 401 }
      );
    }

    const role = String(session.user.role ?? '').trim().toLowerCase();

    if (!['admin', 'teacher'].includes(role)) {
      return NextResponse.json(
        { error: 'You are not authorised to create academic assessments.' },
        { status: 403 }
      );
    }

    const userId = authenticatedUserId(session.user.id);

    if (userId === null) {
      return NextResponse.json(
        { error: 'Invalid authenticated user.' },
        { status: 401 }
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

    const assignmentId = positiveInteger(body.assignmentId);
    const gradingScaleId = positiveInteger(body.gradingScaleId);
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const term = typeof body.term === 'string' ? body.term.trim() : '';
    const academicYear = body.academicYear;
    const maxScore = body.maxScore;

    if (assignmentId === null) {
      return NextResponse.json(
        { error: 'A valid teacher assignment is required.' },
        { status: 400 }
      );
    }

    if (gradingScaleId === null) {
      return NextResponse.json(
        { error: 'A valid grading scale is required.' },
        { status: 400 }
      );
    }

    if (!name || name.length > 100) {
      return NextResponse.json(
        { error: 'Assessment name is required and cannot exceed 100 characters.' },
        { status: 400 }
      );
    }

    if (!VALID_TERMS.includes(term)) {
      return NextResponse.json(
        { error: 'Select a valid academic term.' },
        { status: 400 }
      );
    }

    if (
      typeof academicYear !== 'number' ||
      !Number.isSafeInteger(academicYear) ||
      academicYear < 2000 ||
      academicYear > 2100
    ) {
      return NextResponse.json(
        { error: 'Academic year must be a whole year between 2000 and 2100.' },
        { status: 400 }
      );
    }

    if (
      typeof maxScore !== 'number' ||
      !Number.isSafeInteger(maxScore) ||
      maxScore < 1 ||
      maxScore > 100
    ) {
      return NextResponse.json(
        { error: 'Maximum score must be a whole number between 1 and 100.' },
        { status: 400 }
      );
    }

    const assignment = await prisma.teacherAssignment.findFirst({
      where: {
        id: assignmentId,
        ...(role === 'teacher' ? { teacherId: userId } : {}),
      },
      select: {
        id: true,
        teacherId: true,
        class: true,
        stream: true,
        subject: true,
      },
    });

    if (!assignment) {
      return NextResponse.json(
        {
          error:
            role === 'teacher'
              ? 'The selected assignment does not belong to your account.'
              : 'The selected teacher assignment does not exist.',
        },
        { status: 404 }
      );
    }

    const gradingScale = await prisma.gradingScale.findUnique({
      where: { id: gradingScaleId },
      select: {
        id: true,
        name: true,
        _count: {
          select: {
            gradeBands: true,
          },
        },
      },
    });

    if (!gradingScale || gradingScale._count.gradeBands < 2) {
      return NextResponse.json(
        {
          error:
            'The selected grading scale does not exist or has insufficient grade bands.',
        },
        { status: 400 }
      );
    }

    const assessment = await prisma.$transaction(async (transaction) => {
      await assertActiveAcademicPeriod(
        transaction,
        academicYear,
        term
      );

      return transaction.assessment.create({
        data: {
          assignmentId: assignment.id,
          gradingScaleId: gradingScale.id,
          name,
          term,
          academicYear,
          maxScore,
        },
        include: {
          assignment: {
            select: {
              id: true,
              teacherId: true,
              class: true,
              stream: true,
              subject: true,
              teacher: {
                select: {
                  id: true,
                  email: true,
                },
              },
            },
          },
          gradingScale: {
            select: {
              id: true,
              name: true,
            },
          },
          _count: {
            select: {
              marks: true,
            },
          },
        },
      });
    });

    return NextResponse.json(
      {
        message: 'Academic assessment created successfully.',
        assessment: {
          id: assessment.id,
          name: assessment.name,
          term: assessment.term,
          academicYear: assessment.academicYear,
          maxScore: assessment.maxScore,
          createdAt: assessment.createdAt,
          assignment: assessment.assignment,
          gradingScale: assessment.gradingScale,
          markCount: assessment._count.marks,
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
            'An assessment with this name already exists for the selected assignment, term and academic year.',
        },
        { status: 409 }
      );
    }

    console.error('Academic assessment creation failed:', error);

    return NextResponse.json(
      { error: 'An unexpected error occurred while creating the assessment.' },
      { status: 500 }
    );
  }
}



