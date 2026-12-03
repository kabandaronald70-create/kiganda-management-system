import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import { Prisma } from '@/src/generated/prisma/client';
import { NextResponse } from 'next/server';
import { unstable_rethrow } from 'next/navigation';

const VALID_CLASSES = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6'];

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

export async function GET() {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Authentication required.' },
        { status: 401 }
      );
    }

    const role = session.user.role.trim().toLowerCase();

    if (!['admin', 'teacher'].includes(role)) {
      return NextResponse.json(
        { error: 'You are not authorised to view teacher assignments.' },
        { status: 403 }
      );
    }

    const userId = Number(session.user.id);

    if (!Number.isSafeInteger(userId) || userId <= 0) {
      return NextResponse.json(
        { error: 'Invalid authenticated user.' },
        { status: 401 }
      );
    }

    const assignments = await prisma.teacherAssignment.findMany({
      where: role === 'teacher' ? { teacherId: userId } : undefined,
      orderBy: [
        { class: 'asc' },
        { stream: 'asc' },
        { subject: 'asc' },
      ],
      select: {
        id: true,
        teacherId: true,
        class: true,
        stream: true,
        subject: true,
        createdAt: true,
        teacher: {
          select: {
            id: true,
            email: true,
          },
        },
        _count: {
          select: {
            assessments: true,
          },
        },
      },
    });

    const studentGroups = await prisma.student.groupBy({
      by: ['class', 'stream'],
      where: {
        isArchived: false,
      },
      _count: {
        _all: true,
      },
    });

    const assignmentsWithCounts = assignments.map((assignment) => {
      const matchingGroup = studentGroups.find(
        (group) =>
          group.class === assignment.class &&
          group.stream === assignment.stream
      );

      return {
        id: assignment.id,
        teacherId: assignment.teacherId,
        teacher: assignment.teacher,
        class: assignment.class,
        stream: assignment.stream,
        subject: assignment.subject,
        activeStudentCount: matchingGroup?._count._all ?? 0,
        assessmentCount: assignment._count.assessments,
        createdAt: assignment.createdAt,
      };
    });

    return NextResponse.json({
      assignments: assignmentsWithCounts,
      total: assignmentsWithCounts.length,
    });
  } catch (error: unknown) {
    unstable_rethrow(error);

    console.error('Teacher assignment retrieval failed:', error);

    return NextResponse.json(
      { error: 'An unexpected error occurred while retrieving assignments.' },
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

    if (session.user.role.trim().toLowerCase() !== 'admin') {
      return NextResponse.json(
        { error: 'Only administrators can create teacher assignments.' },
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

    const teacherId = positiveInteger(body.teacherId);
    const className =
      typeof body.class === 'string' ? body.class.trim() : '';
    const stream =
      typeof body.stream === 'string' ? body.stream.trim() : '';
    const subject =
      typeof body.subject === 'string' ? body.subject.trim() : '';

    if (teacherId === null) {
      return NextResponse.json(
        { error: 'teacherId must be a positive integer.' },
        { status: 400 }
      );
    }

    if (!VALID_CLASSES.includes(className)) {
      return NextResponse.json(
        { error: 'Select a valid class from S1 to S6.' },
        { status: 400 }
      );
    }

    if (!stream || stream.length > 50) {
      return NextResponse.json(
        { error: 'A valid stream is required (maximum 50 characters).' },
        { status: 400 }
      );
    }

    if (!subject || subject.length > 100) {
      return NextResponse.json(
        { error: 'A valid subject is required (maximum 100 characters).' },
        { status: 400 }
      );
    }

    const teacher = await prisma.user.findUnique({
      where: { id: teacherId },
      select: {
        id: true,
        email: true,
        role: true,
      },
    });

    if (!teacher || teacher.role.trim().toLowerCase() !== 'teacher') {
      return NextResponse.json(
        { error: 'The selected account is not an active teacher account.' },
        { status: 404 }
      );
    }

    const activeStudentCount = await prisma.student.count({
      where: {
        class: className,
        stream,
        isArchived: false,
      },
    });

    if (activeStudentCount === 0) {
      return NextResponse.json(
        {
          error: 'The selected class and stream have no active students.',
        },
        { status: 409 }
      );
    }

    const assignment = await prisma.teacherAssignment.create({
      data: {
        teacherId,
        class: className,
        stream,
        subject,
      },
      select: {
        id: true,
        teacherId: true,
        class: true,
        stream: true,
        subject: true,
        createdAt: true,
        teacher: {
          select: {
            id: true,
            email: true,
          },
        },
      },
    });

    return NextResponse.json(
      {
        message: 'Teacher assignment created successfully.',
        assignment: {
          ...assignment,
          activeStudentCount,
        },
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    unstable_rethrow(error);

    if (isUniqueConstraintError(error)) {
      return NextResponse.json(
        {
          error:
            'This teacher is already assigned to the selected class, stream and subject.',
        },
        { status: 409 }
      );
    }

    console.error('Teacher assignment creation failed:', error);

    return NextResponse.json(
      { error: 'An unexpected error occurred while creating the assignment.' },
      { status: 500 }
    );
  }
}
