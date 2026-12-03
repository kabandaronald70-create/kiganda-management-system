import type { Metadata } from 'next';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import TeacherAssignmentsManager from '@/components/TeacherAssignmentsManager';

export const metadata: Metadata = {
  title: 'Teacher Assignments | Highway SMS',
};

export const instant = false;

export default async function TeacherAssignmentsPage() {
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  if (session.user.role.trim().toLowerCase() !== 'admin') {
    redirect('/dashboard');
  }

  const [teachers, classStreams] = await Promise.all([
    prisma.user.findMany({
      where: {
        role: {
          equals: 'teacher',
          mode: 'insensitive',
        },
      },
      select: {
        id: true,
        email: true,
      },
      orderBy: {
        email: 'asc',
      },
    }),

    prisma.student.groupBy({
      by: ['class', 'stream'],
      where: {
        isArchived: false,
      },
      _count: {
        _all: true,
      },
      orderBy: [
        { class: 'asc' },
        { stream: 'asc' },
      ],
    }),
  ]);

  const availableClasses = classStreams.map((item) => ({
    class: item.class,
    stream: item.stream,
    activeStudentCount: item._count._all,
  }));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Teacher Assignments
        </h1>
        <p className="mt-2 text-slate-500">
          Assign teachers to classes, streams and subjects, and manage
          their teaching responsibilities.
        </p>
      </div>

      <TeacherAssignmentsManager
        teachers={teachers}
        availableClasses={availableClasses}
      />
    </div>
  );
}
