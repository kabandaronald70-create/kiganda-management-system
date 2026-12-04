import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import {
  AcademicCalendarWriteError,
  assertActiveAttendanceDate,
} from '@/lib/academic-calendar';
import { Prisma } from '@/src/generated/prisma/client';
import { NextResponse } from 'next/server';
import { unstable_rethrow } from 'next/navigation';

const ATTENDANCE_STATUSES = [
  'Present',
  'Absent',
  'Late',
  'Excused',
] as const;

type AttendanceStatus = (typeof ATTENDANCE_STATUSES)[number];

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

function isNonEmptyString(
  value: unknown,
  maximumLength: number
): value is string {
  return (
    typeof value === 'string' &&
    value.trim().length > 0 &&
    value.trim().length <= maximumLength
  );
}

function isAttendanceStatus(value: unknown): value is AttendanceStatus {
  return (
    typeof value === 'string' &&
    ATTENDANCE_STATUSES.includes(value as AttendanceStatus)
  );
}

function isUniqueConstraintError(error: unknown): boolean {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === 'P2002'
  );
}

function isValidDateString(value: unknown): value is string {
  if (
    typeof value !== 'string' ||
    !/^\d{4}-\d{2}-\d{2}$/.test(value)
  ) {
    return false;
  }

  const parsed = new Date(`${value}T00:00:00.000Z`);

  return (
    !Number.isNaN(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === value
  );
}

/**
 * Attendance is stored using canonical UTC midnight timestamps.
 * The calendar date used as the default is determined in Uganda time.
 */
function getUgandaDate(): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Kampala',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());

  const values = Object.fromEntries(
    parts.map((part) => [part.type, part.value])
  );

  return `${values.year}-${values.month}-${values.day}`;
}

function attendanceDate(value: string): Date {
  return new Date(`${value}T00:00:00.000Z`);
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
        { error: 'You are not authorised to access student attendance.' },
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

async function hasClassAccess(
  userId: number,
  role: string,
  className: string,
  stream: string
): Promise<boolean> {
  // Administrators can view attendance for every class and stream.
  if (role === 'admin') {
    return true;
  }

  // Teachers are restricted to their assigned classes and streams.
  const assignment = await prisma.teacherAssignment.findFirst({
    where: {
      teacherId: userId,
      class: className,
      stream,
    },
    select: {
      id: true,
    },
  });

  return Boolean(assignment);
}

/**
 * GET /api/teacher/attendance?class=S1&stream=A&date=YYYY-MM-DD
 *
 * Admin: view attendance for any class and stream.
 * Teacher: view attendance only for assigned classes and streams.
 */
export async function GET(request: Request) {
  try {
    const user = await getAuthenticatedUser();

    if ('error' in user) {
      return user.error;
    }

    const { searchParams } = new URL(request.url);

    const className = searchParams.get('class')?.trim();
    const stream = searchParams.get('stream')?.trim();
    const requestedDate = searchParams.get('date') ?? getUgandaDate();

    if (
      !isNonEmptyString(className, 30) ||
      !isNonEmptyString(stream, 50)
    ) {
      return NextResponse.json(
        { error: 'A valid class and stream are required.' },
        { status: 400 }
      );
    }

    if (!isValidDateString(requestedDate)) {
      return NextResponse.json(
        { error: 'A valid attendance date is required (YYYY-MM-DD).' },
        { status: 400 }
      );
    }

    const normalizedClass = className.trim();
    const normalizedStream = stream.trim();

    const allowed = await hasClassAccess(
      user.userId,
      user.role,
      normalizedClass,
      normalizedStream
    );

    if (!allowed) {
      return NextResponse.json(
        { error: 'You are not authorised to access this class.' },
        { status: 403 }
      );
    }

    const selectedDate = attendanceDate(requestedDate);
    const selectedTerm = await prisma.academicTerm.findFirst({
      where: {
        startDate: { lte: selectedDate },
        endDate: { gte: selectedDate },
      },
      orderBy: { startDate: 'desc' },
      select: { startDate: true },
    });
    const termStartDate = selectedTerm?.startDate ?? selectedDate;

    const students = await prisma.student.findMany({
      where: {
        class: normalizedClass,
        stream: normalizedStream,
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
        attendance: {
          where: {
            date: selectedDate,
          },
          select: {
            id: true,
            status: true,
            recordedById: true,
          },
          take: 1,
        },
      },
    });

    const termCountsByStudent = new Map<
      number,
      Record<AttendanceStatus, number>
    >(
      students.map((student) => [
        student.id,
        { Present: 0, Absent: 0, Late: 0, Excused: 0 },
      ])
    );

    const termAttendance = students.length
      ? await prisma.attendance.groupBy({
          by: ['studentId', 'status'],
          where: {
            studentId: { in: students.map((student) => student.id) },
            date: {
              gte: termStartDate,
              lte: selectedDate,
            },
          },
          _count: { _all: true },
        })
      : [];

    for (const attendance of termAttendance) {
      const studentCounts = termCountsByStudent.get(attendance.studentId);

      if (studentCounts && isAttendanceStatus(attendance.status)) {
        studentCounts[attendance.status] = attendance._count._all;
      }
    }

    const records = students.map((student) => ({
      id: student.id,
      firstName: student.firstName,
      lastName: student.lastName,
      attendanceId: student.attendance[0]?.id ?? null,
      status: student.attendance[0]?.status ?? null,
      recordedById: student.attendance[0]?.recordedById ?? null,
      termCounts: termCountsByStudent.get(student.id) ?? {
        Present: 0,
        Absent: 0,
        Late: 0,
        Excused: 0,
      },
    }));

    const recordedCount = records.filter(
      (student) => student.attendanceId !== null
    ).length;

    const statusCounts = {
      Present: records.filter((student) => student.status === 'Present').length,
      Absent: records.filter((student) => student.status === 'Absent').length,
      Late: records.filter((student) => student.status === 'Late').length,
      Excused: records.filter((student) => student.status === 'Excused').length,
    };

    return NextResponse.json({
      date: requestedDate,
      class: normalizedClass,
      stream: normalizedStream,
      statuses: ATTENDANCE_STATUSES,
      students: records,
      statusCounts,
      summary: {
        totalStudents: records.length,
        recorded: recordedCount,
        notRecorded: records.length - recordedCount,
      },
      permissions: {
        canView: true,
        canRecord: user.role === 'teacher',
        canUpdate: user.role === 'teacher',
      },
    });
  } catch (error) {
    unstable_rethrow(error);

    console.error('Attendance retrieval failed:', error);

    return NextResponse.json(
      { error: 'An unexpected error occurred while retrieving attendance.' },
      { status: 500 }
    );
  }
}

/**
 * POST and PUT are strictly teacher-only.
 *
 * POST: create attendance.
 * PUT: update existing attendance.
 *
 * Administrators are explicitly denied modification access.
 */
async function saveAttendance(
  request: Request,
  operation: 'create' | 'update'
) {
  try {
    const user = await getAuthenticatedUser();

    if ('error' in user) {
      return user.error;
    }

    // Administrators have view-only attendance permissions.
    if (user.role !== 'teacher') {
      return NextResponse.json(
        {
          error:
            'Administrators have view-only access. Only assigned teachers can record or update student attendance.',
        },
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

    const studentId = positiveInteger(body.studentId);
    const className = body.class;
    const stream = body.stream;
    const date = body.date;
    const status = body.status;

    if (
      studentId === null ||
      !isNonEmptyString(className, 30) ||
      !isNonEmptyString(stream, 50)
    ) {
      return NextResponse.json(
        { error: 'Valid student, class and stream details are required.' },
        { status: 400 }
      );
    }

    const normalizedClass = className.trim();
    const normalizedStream = stream.trim();

    if (!isValidDateString(date)) {
      return NextResponse.json(
        { error: 'A valid attendance date is required (YYYY-MM-DD).' },
        { status: 400 }
      );
    }

    if (!isAttendanceStatus(status)) {
      return NextResponse.json(
        {
          error:
            'Attendance status must be Present, Absent, Late or Excused.',
        },
        { status: 400 }
      );
    }

    const allowed = await hasClassAccess(
      user.userId,
      user.role,
      normalizedClass,
      normalizedStream
    );

    if (!allowed) {
      return NextResponse.json(
        {
          error:
            'You can only manage attendance for your assigned classes and streams.',
        },
        { status: 403 }
      );
    }

    const student = await prisma.student.findFirst({
      where: {
        id: studentId,
        class: normalizedClass,
        stream: normalizedStream,
        isArchived: false,
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
      },
    });

    if (!student) {
      return NextResponse.json(
        {
          error:
            'The student is not active or does not belong to the selected class and stream.',
        },
        { status: 404 }
      );
    }

    const selectedDate = attendanceDate(date);

    const existingAttendance = await prisma.attendance.findFirst({
      where: {
        studentId,
        date: selectedDate,
      },
      select: {
        id: true,
      },
    });

    if (operation === 'create' && existingAttendance) {
      return NextResponse.json(
        {
          error:
            'Attendance already exists for this student on this date. Use the update operation instead.',
        },
        { status: 409 }
      );
    }

    if (operation === 'update' && !existingAttendance) {
      return NextResponse.json(
        {
          error:
            'No existing attendance record was found for this student on this date.',
        },
        { status: 404 }
      );
    }

    const attendance = await prisma.$transaction(async (transaction) => {
      await assertActiveAttendanceDate(transaction, selectedDate);

      return operation === 'create'
        ? await transaction.attendance.create({
            data: {
              studentId,
              date: selectedDate,
              status,
              recordedById: user.userId,
            },
            select: {
              id: true,
              studentId: true,
              date: true,
              status: true,
              recordedById: true,
            },
          })
        : await transaction.attendance.update({
            where: {
              id: existingAttendance!.id,
            },
            data: {
              status,
              recordedById: user.userId,
            },
            select: {
              id: true,
              studentId: true,
              date: true,
              status: true,
              recordedById: true,
            },
          });
    });

    return NextResponse.json(
      {
        message:
          operation === 'create'
            ? 'Attendance recorded successfully.'
            : 'Attendance updated successfully.',
        attendance: {
          ...attendance,
          date,
          student: {
            id: student.id,
            firstName: student.firstName,
            lastName: student.lastName,
          },
        },
      },
      { status: operation === 'create' ? 201 : 200 }
    );
  } catch (error) {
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
            'Attendance already exists for this student on this date. Refresh the attendance list and try again.',
        },
        { status: 409 }
      );
    }

    console.error('Attendance saving failed:', error);

    return NextResponse.json(
      { error: 'An unexpected error occurred while saving attendance.' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  return saveAttendance(request, 'create');
}

export async function PUT(request: Request) {
  return saveAttendance(request, 'update');
}
