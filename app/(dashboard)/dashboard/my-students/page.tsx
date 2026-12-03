import type { Metadata } from 'next';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import { connection } from 'next/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'My Students | Highway SMS',
};

export const instant = false;

interface MyStudentsPageProps {
  searchParams: Promise<{
    class?: string;
    stream?: string;
  }>;
}

export default async function MyStudentsPage({
  searchParams,
}: MyStudentsPageProps) {
  await connection();

  const session = await auth();

  if (!session?.user?.id) {
    redirect('/login');
  }

  if (String(session.user.role ?? '').trim().toLowerCase() !== 'teacher') {
    redirect('/dashboard');
  }

  const teacherId = Number(session.user.id);

  if (!Number.isSafeInteger(teacherId) || teacherId <= 0) {
    redirect('/login');
  }

  const params = await searchParams;
  const selectedClass = params.class?.trim() ?? '';
  const selectedStream = params.stream?.trim() ?? '';

  if (Boolean(selectedClass) !== Boolean(selectedStream)) {
    redirect('/dashboard/my-students');
  }

  const assignments = await prisma.teacherAssignment.findMany({
    where: { teacherId },
    select: {
      class: true,
      stream: true,
      subject: true,
    },
    orderBy: [
      { class: 'asc' },
      { stream: 'asc' },
      { subject: 'asc' },
    ],
  });

  const classStreams = Array.from(
    new Map(
      assignments.map((assignment) => [
        `${assignment.class}-${assignment.stream}`,
        {
          class: assignment.class,
          stream: assignment.stream,
        },
      ]),
    ).values(),
  );

  const selectedAssignment = selectedClass && selectedStream
    ? classStreams.find(
        (item) =>
          item.class === selectedClass &&
          item.stream === selectedStream,
      )
    : null;

  if (selectedClass && selectedStream && !selectedAssignment) {
    redirect('/dashboard/my-students');
  }

  const authorizedGroups = selectedAssignment
    ? [selectedAssignment]
    : classStreams;

  const students = authorizedGroups.length > 0
    ? await prisma.student.findMany({
        where: {
          isArchived: false,
          OR: authorizedGroups.map((group) => ({
            class: group.class,
            stream: group.stream,
          })),
        },
        select: {
          id: true,
          firstName: true,
          lastName: true,
          class: true,
          stream: true,
        },
        orderBy: [
          { class: 'asc' },
          { stream: 'asc' },
          { firstName: 'asc' },
          { lastName: 'asc' },
        ],
      })
    : [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          My Students
        </h1>
        <p className="mt-2 text-slate-500">
          View active students in the classes and streams assigned to you.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-slate-800">
            Assigned Classes
          </h2>

          {(selectedClass || selectedStream) && (
            <Link
              href="/dashboard/my-students"
              className="text-sm font-semibold text-blue-600 hover:underline"
            >
              View all my classes
            </Link>
          )}
        </div>

        {classStreams.length === 0 ? (
          <div className="rounded-lg border border-gray-200 bg-white p-8 text-center">
            <h3 className="font-semibold text-slate-800">
              No classes assigned yet
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Your student records will appear here after an administrator
              assigns you a class and stream.
            </p>
          </div>
        ) : (
          <div className="flex flex-wrap gap-3">
            {classStreams.map((group) => {
              const isSelected =
                selectedClass === group.class &&
                selectedStream === group.stream;

              return (
                <Link
                  key={`${group.class}-${group.stream}`}
                  href={{
                    pathname: '/dashboard/my-students',
                    query: {
                      class: group.class,
                      stream: group.stream,
                    },
                  }}
                  className={`rounded-lg border px-4 py-3 text-sm font-semibold transition ${
                    isSelected
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-gray-200 bg-white text-slate-700 hover:border-blue-400'
                  }`}
                >
                  {group.class} - {group.stream}
                </Link>
              );
            })}
          </div>
        )}
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            Student Records
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            {selectedAssignment
              ? `Students in ${selectedClass} - ${selectedStream}.`
              : 'Students across all your assigned classes and streams.'}
          </p>
          <p className="mt-1 text-sm font-semibold text-slate-700">
            {students.length} active student{students.length === 1 ? '' : 's'}
          </p>
        </div>

        {students.length === 0 ? (
          <div className="rounded-lg border border-gray-200 bg-white p-8 text-center">
            <p className="text-gray-500">
              No active students were found in the selected classes.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
            <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 font-semibold text-gray-900">
                    Student ID
                  </th>
                  <th className="px-6 py-3 font-semibold text-gray-900">
                    First Name
                  </th>
                  <th className="px-6 py-3 font-semibold text-gray-900">
                    Last Name
                  </th>
                  <th className="px-6 py-3 font-semibold text-gray-900">
                    Class
                  </th>
                  <th className="px-6 py-3 font-semibold text-gray-900">
                    Stream
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {students.map((student) => (
                  <tr key={student.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-slate-800">
                      {student.id}
                    </td>
                    <td className="px-6 py-4 text-gray-700">
                      {student.firstName}
                    </td>
                    <td className="px-6 py-4 text-gray-700">
                      {student.lastName}
                    </td>
                    <td className="px-6 py-4 text-gray-700">
                      {student.class}
                    </td>
                    <td className="px-6 py-4 text-gray-700">
                      {student.stream}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
