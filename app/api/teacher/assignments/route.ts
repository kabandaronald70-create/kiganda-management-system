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

function isForeignKeyConstraintError(error: unknown): boolean {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === 'P2003'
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

export async function PUT(request: Request) {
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
        { error: 'Only administrators can update teacher assignments.' },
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

    const id = positiveInteger(body.id);
    const teacherId = positiveInteger(body.teacherId);
    const className =
      typeof body.class === 'string' ? body.class.trim() : '';
    const stream =
      typeof body.stream === 'string' ? body.stream.trim() : '';
    const subject =
      typeof body.subject === 'string' ? body.subject.trim() : '';

    if (id === null || teacherId === null) {
      return NextResponse.json(
        { error: 'A valid assignment and teacher ID are required.' },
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

    const existing = await prisma.teacherAssignment.findUnique({
      where: { id },
      select: { id: true, class: true, stream: true },
    });

    if (!existing) {
      return NextResponse.json(
        { error: 'Teacher assignment not found.' },
        { status: 404 }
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

    if (
      activeStudentCount === 0 &&
      (className !== existing.class || stream !== existing.stream)
    ) {
      return NextResponse.json(
        {
          error: 'The selected class and stream have no active students.',
        },
        { status: 409 }
      );
    }

    const assignment = await prisma.teacherAssignment.update({
      where: { id },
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

    return NextResponse.json({
      message: 'Teacher assignment updated successfully.',
      assignment: {
        ...assignment,
        activeStudentCount,
      },
    });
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

    console.error('Teacher assignment update failed:', error);

    return NextResponse.json(
      { error: 'An unexpected error occurred while updating the assignment.' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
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
        { error: 'Only administrators can delete teacher assignments.' },
        { status: 403 }
      );
    }

    const id = Number(new URL(request.url).searchParams.get('id'));

    if (!Number.isSafeInteger(id) || id <= 0) {
      return NextResponse.json(
        { error: 'A valid teacher assignment ID is required.' },
        { status: 400 }
      );
    }

    const result = await prisma.$transaction(async (transaction) => {
      const assignment = await transaction.teacherAssignment.findUnique({
        where: { id },
        select: {
          id: true,
          _count: { select: { assessments: true } },
        },
      });

      if (!assignment) {
        return 'not-found';
      }

      if (assignment._count.assessments > 0) {
        return 'has-assessments';
      }

      await transaction.teacherAssignment.delete({ where: { id } });

      return 'deleted';
    });

    if (result === 'not-found') {
      return NextResponse.json(
        { error: 'Teacher assignment not found.' },
        { status: 404 }
      );
    }

    if (result === 'has-assessments') {
      return NextResponse.json(
        {
          error:
            'This teacher assignment cannot be deleted because academic assessments use it.',
        },
        { status: 409 }
      );
    }

    return NextResponse.json({
      message: 'Teacher assignment deleted successfully.',
    });
  } catch (error: unknown) {
    unstable_rethrow(error);

    if (isForeignKeyConstraintError(error)) {
      return NextResponse.json(
        {
          error:
            'This teacher assignment cannot be deleted because academic assessments use it.',
        },
        { status: 409 }
      );
    }

    console.error('Teacher assignment deletion failed:', error);

    return NextResponse.json(
      { error: 'An unexpected error occurred while deleting the assignment.' },
      { status: 500 }
    );
  }
}
