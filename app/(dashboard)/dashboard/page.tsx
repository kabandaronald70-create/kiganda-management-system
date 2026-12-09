import type { Metadata } from 'next';
import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';
import TeacherDashboard from '@/components/TeacherDashboard';
import ParentDashboard from '@/components/ParentDashboard';
import DataTable from '@/components/DataTable';
import { prisma } from '@/lib/prisma';
import { Prisma } from '@/src/generated/prisma/client';

import Link from 'next/link';
import SuccessBanner from '@/components/SuccessBanner';
import { archiveStudent } from '@/lib/auth-actions';

export const metadata: Metadata = {
  title: 'Admin Dashboard',
};

export const instant = false;

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ success?: string }>;
}) {
  await connection();

  const session = await auth();

  if (!session?.user?.id) {
    redirect('/login');
  }

  const role = String(session.user.role ?? '').trim().toLowerCase();

  if (role === 'teacher') {
    const teacherId = Number(session.user.id);

    if (!Number.isSafeInteger(teacherId) || teacherId <= 0) {
      redirect('/login');
    }

    const assignments = await prisma.teacherAssignment.findMany({
      where: { teacherId },
      orderBy: [
        { class: 'asc' },
        { stream: 'asc' },
        { subject: 'asc' },
      ],
      select: {
        id: true,
        class: true,
        stream: true,
        subject: true,
        _count: {
          select: { assessments: true },
        },
      },
    });

    const studentGroups = assignments.length > 0
      ? await prisma.student.groupBy({
          by: ['class', 'stream'],
          where: {
            isArchived: false,
            OR: assignments.map((assignment) => ({
              class: assignment.class,
              stream: assignment.stream,
            })),
          },
          _count: { _all: true },
        })
      : [];

    const studentCounts = new Map(
      studentGroups.map((group) => [
        `${group.class}-${group.stream}`,
        group._count._all,
      ]),
    );

    const teacherAssignments = assignments.map((assignment) => ({
      id: assignment.id,
      class: assignment.class,
      stream: assignment.stream,
      subject: assignment.subject,
      activeStudentCount:
        studentCounts.get(`${assignment.class}-${assignment.stream}`) ?? 0,
      assessmentCount: assignment._count.assessments,
    }));

    return <TeacherDashboard assignments={teacherAssignments} />;
  }

  if (role === 'parent') {
    return <ParentDashboard />;
  }

  if (role === 'bursar') {
    redirect('/dashboard/fees');
  }

  if (role !== 'admin') {
    redirect('/login');
  }

  const params = await searchParams;
  const showSuccess = params.success === 'true';

  const [
    students,
    totalStudents,
    activeStudents,
    feeAssessments,
    feePaymentTotals,
    feesCollectedAggregate,
  ] = await prisma.$transaction([
    prisma.student.findMany({
      where: { isArchived: false },
      orderBy: { id: 'desc' },
      take: 5,
    }),
    prisma.student.count({
      where: { isArchived: false },
    }),
    prisma.student.findMany({
      where: { isArchived: false },
      select: { id: true, class: true },
    }),
    prisma.feeAssessment.findMany({
      select: { id: true, class: true, amountDue: true },
    }),
    prisma.feePayment.groupBy({
      by: ['studentId', 'assessmentId'],
      orderBy: [
        { studentId: 'asc' },
        { assessmentId: 'asc' },
      ],
      _sum: { amount: true },
    }),
    prisma.feePayment.aggregate({
      _sum: { amount: true },
    }),
  ]);

  const feesCollected =
    feesCollectedAggregate._sum.amount ?? new Prisma.Decimal(0);

  const paidByStudentAssessment = new Map(
    feePaymentTotals.map((payment) => [
      `${payment.studentId}:${payment.assessmentId}`,
      payment._sum?.amount ?? new Prisma.Decimal(0),
    ]),
  );

  let outstandingFees = new Prisma.Decimal(0);

  for (const student of activeStudents) {
    for (const assessment of feeAssessments) {
      if (assessment.class !== student.class) continue;

      const amountPaid =
        paidByStudentAssessment.get(`${student.id}:${assessment.id}`) ??
        new Prisma.Decimal(0);

      const balance = assessment.amountDue.minus(amountPaid);

      if (balance.greaterThan(0)) {
        outstandingFees = outstandingFees.plus(balance);
      }
    }
  }

  const formatUGX = (amount: Prisma.Decimal) =>
    `UGX ${new Intl.NumberFormat('en-UG', {
      maximumFractionDigits: 0,
    }).format(amount.toNumber())}`;

  const feesCollectedLabel = formatUGX(feesCollected);
  const outstandingFeesLabel = formatUGX(outstandingFees);

  // FIX: Map the Prisma objects to plain objects to prevent hydration errors
  const plainStudents = students.map((s) => ({
    id: s.id,
    firstName: s.firstName,
    lastName: s.lastName,
    class: s.class,
    stream: s.stream,
    isArchived: s.isArchived,
  }));

  return (
    <div className="space-y-8">
      {showSuccess && <SuccessBanner />}

      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Admin Dashboard</h1>
          <p className="text-slate-500">Welcome back, Administrator.</p>
        </div>

        <div className="flex w-full gap-4 sm:w-auto">
          <Link
            href="/dashboard/students/new"
            className="w-full rounded-lg bg-blue-600 px-4 py-2 text-center font-semibold text-white transition hover:bg-blue-700 sm:w-auto"
          >
            + Add Student
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-blue-500">
          <h2 className="text-gray-500 font-semibold">Total Active Students</h2>
          <p className="text-3xl font-bold text-slate-800 mt-2">
            {totalStudents}
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-emerald-500">
          <h2 className="text-gray-500 font-semibold">Fees Collected</h2>
          <p className="text-3xl font-bold text-slate-800 mt-2">{feesCollectedLabel}</p>
          <p className="text-xs text-gray-600 mt-1">Total recorded payments</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-amber-500">
          <h2 className="text-gray-500 font-semibold">Outstanding Fees</h2>
          <p className="text-3xl font-bold text-slate-800 mt-2">{outstandingFeesLabel}</p>
          <p className="text-xs text-gray-600 mt-1">Unpaid balances for active students</p>
        </div>
      </div>

      {/* Reusable DataTable */}
      <div>
        <h2 className="text-xl font-bold text-slate-800 mb-4">
          Recent Student Records
        </h2>
        {plainStudents.length === 0 ? (
          <p className="text-gray-500">
            No students found. Click &quot;+ Add Student&quot; to create one.
          </p>
        ) : (
          <DataTable
            data={plainStudents}
            columns={[
              { key: 'id', header: 'ID' },
              { key: 'firstName', header: 'First Name' },
              { key: 'lastName', header: 'Last Name' },
              { key: 'class', header: 'Class' },
              { key: 'stream', header: 'Stream' },
              {
                key: 'isArchived',
                header: 'Status',
                render: (student) => (
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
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
                key: 'id',
                header: 'Actions',
                render: (student) => (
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
            ]}
          />
        )}
      </div>
    </div>
  );
}




