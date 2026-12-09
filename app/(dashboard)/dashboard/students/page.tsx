import type { Metadata } from 'next';
import { connection } from 'next/server';
import Link from 'next/link';
import DataTable from '@/components/DataTable';
import { prisma } from '@/lib/prisma';
import { archiveStudent } from '@/lib/auth-actions';

export const metadata: Metadata = {
  title: 'Students | Highway SMS',
};

export const instant = false;

export default async function StudentsPage() {
  await connection();

  const [students, totalStudents, activeStudents, archivedStudents] =
    await Promise.all([
      prisma.student.findMany({
        orderBy: {
          id: 'desc',
        },
        select: {
          id: true,
          firstName: true,
          lastName: true,
          class: true,
          stream: true,
          isArchived: true,
        },
      }),
      prisma.student.count(),
      prisma.student.count({
        where: { isArchived: false },
      }),
      prisma.student.count({
        where: { isArchived: true },
      }),
    ]);

  const columns = [
    {
      key: 'id' as const,
      header: 'ID',
    },
    {
      key: 'firstName' as const,
      header: 'First Name',
    },
    {
      key: 'lastName' as const,
      header: 'Last Name',
    },
    {
      key: 'class' as const,
      header: 'Class',
    },
    {
      key: 'stream' as const,
      header: 'Stream',
    },
    {
      key: 'isArchived' as const,
      header: 'Status',
      render: (student: (typeof students)[number]) => (
        <span
          className={`rounded-full px-2 py-1 text-xs font-semibold ${
            student.isArchived
              ? 'bg-red-100 text-red-800'
              : 'bg-green-100 text-green-800'
          }`}
        >
          {student.isArchived ? 'Archived' : 'Active'}
        </span>
      ),
    },
    {
      key: 'id' as const,
      header: 'Actions',
      render: (student: (typeof students)[number]) =>
        student.isArchived ? (
          <span className="text-gray-600 text-sm">No actions</span>
        ) : (
          <form
            action={async () => {
              'use server';
              await archiveStudent(student.id);
            }}
          >
            <button
              type="submit"
              className="text-red-600 hover:text-red-800 text-sm font-semibold hover:underline"
            >
              Archive
            </button>
          </form>
        ),
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Students
          </h1>
          <p className="mt-2 text-slate-500">
            View and manage all registered student records.
          </p>
        </div>

        <Link
          href="/dashboard/students/new"
          className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-700"
        >
          + Add Student
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-lg border-l-4 border-blue-500 bg-white p-6 shadow">
          <h2 className="font-semibold text-gray-500">
            Total Students
          </h2>
          <p className="mt-2 text-3xl font-bold text-slate-800">
            {totalStudents}
          </p>
        </div>

        <div className="rounded-lg border-l-4 border-emerald-500 bg-white p-6 shadow">
          <h2 className="font-semibold text-gray-500">
            Active Students
          </h2>
          <p className="mt-2 text-3xl font-bold text-slate-800">
            {activeStudents}
          </p>
        </div>

        <div className="rounded-lg border-l-4 border-amber-500 bg-white p-6 shadow">
          <h2 className="font-semibold text-gray-500">
            Archived Students
          </h2>
          <p className="mt-2 text-3xl font-bold text-slate-800">
            {archivedStudents}
          </p>
        </div>
      </div>

      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            All Student Records
          </h2>
          <p className="text-sm text-gray-500">
            Active and archived student records are displayed below.
          </p>
        </div>

        <DataTable data={students} columns={columns} />
      </section>
    </div>
  );
}
