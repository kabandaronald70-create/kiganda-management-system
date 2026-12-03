import type { Metadata } from 'next';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import { connection } from 'next/server';
import { redirect } from 'next/navigation';
import AttendanceManager from '@/components/AttendanceManager';

export const metadata: Metadata = {
  title: 'Student Attendance | Highway SMS',
};

export const instant = false;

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

export default async function AttendancePage() {
  await connection();

  const session = await auth();

  if (!session?.user?.id) {
    redirect('/login');
  }

  const role = String(session.user.role ?? '')
    .trim()
    .toLowerCase();

  if (role !== 'admin' && role !== 'teacher') {
    redirect('/dashboard');
  }

  let classStreams: { class: string; stream: string }[];

  if (role === 'admin') {
    const groups = await prisma.student.groupBy({
      by: ['class', 'stream'],
      where: {
        isArchived: false,
      },
      orderBy: [
        { class: 'asc' },
        { stream: 'asc' },
      ],
    });

    classStreams = groups.map((group) => ({
      class: group.class,
      stream: group.stream,
    }));
  } else {
    const teacherId = Number(session.user.id);

    if (!Number.isSafeInteger(teacherId) || teacherId <= 0) {
      redirect('/login');
    }

    const assignments = await prisma.teacherAssignment.findMany({
      where: {
        teacherId,
      },
      select: {
        class: true,
        stream: true,
      },
      orderBy: [
        { class: 'asc' },
        { stream: 'asc' },
      ],
    });

    classStreams = Array.from(
      new Map(
        assignments.map((assignment) => [
          `${assignment.class}|${assignment.stream}`,
          {
            class: assignment.class,
            stream: assignment.stream,
          },
        ])
      ).values()
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Student Attendance
        </h1>

        <p className="mt-2 text-slate-500">
          {role === 'admin'
            ? 'View attendance records across all active classes and streams.'
            : 'Record and update attendance for your assigned classes and streams.'}
        </p>
      </div>

      <AttendanceManager
        role={role}
        classStreams={classStreams}
        initialDate={getUgandaDate()}
      />
    </div>
  );
}
