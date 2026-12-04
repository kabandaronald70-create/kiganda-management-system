import type { Metadata } from 'next';
import { auth } from '@/auth';
import { connection } from 'next/server';
import { redirect, notFound } from 'next/navigation';
import AcademicMarksManager from '@/components/AcademicMarksManager';

export const metadata: Metadata = {
  title: 'Student Marks | Highway SMS',
};

export const instant = false;

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function AcademicMarksPage({
  params,
}: PageProps) {
  await connection();

  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  const role = String(session.user.role ?? '')
    .trim()
    .toLowerCase();

  if (!['admin', 'teacher'].includes(role)) {
    redirect('/dashboard');
  }

  const dashboardRole = role === 'admin' ? 'admin' : 'teacher';

  const { id } = await params;
  const assessmentId = Number(id);

  if (
    !Number.isSafeInteger(assessmentId) ||
    assessmentId <= 0
  ) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div>
        <a
          href="/dashboard/assessments"
          className="text-sm font-semibold text-blue-600 hover:underline"
        >
          &larr; Back to Academic Assessments
        </a>

        <h1 className="mt-4 text-3xl font-bold text-slate-800">
          {dashboardRole === 'admin' ? 'Student Marks' : 'Student Marks Entry'}
        </h1>

        <p className="mt-2 text-slate-500">
          {dashboardRole === 'admin'
            ? 'Review recorded student marks, grades and remarks.'
            : 'Record and manage student marks. Grades and remarks are calculated automatically.'}
        </p>
      </div>

      <AcademicMarksManager
        assessmentId={assessmentId}
        role={dashboardRole}
      />
    </div>
  );
}
