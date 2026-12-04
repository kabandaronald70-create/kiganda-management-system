import type { Metadata } from 'next';
import { auth } from '@/auth';
import { connection } from 'next/server';
import { redirect } from 'next/navigation';
import AcademicAssessmentManager from '@/components/AcademicAssessmentManager';

export const metadata: Metadata = {
  title: 'Academic Assessments | Highway SMS',
};

export const instant = false;

export default async function AcademicAssessmentsPage() {
  await connection();

  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  const role = String(session.user.role ?? '').trim().toLowerCase();

  if (!['admin', 'teacher'].includes(role)) {
    redirect('/dashboard');
  }

  const dashboardRole = role === 'admin' ? 'admin' : 'teacher';

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Academic Assessments
        </h1>
        <p className="mt-2 text-slate-500">
          {dashboardRole === 'admin'
            ? 'Review subject assessments and student mark-entry progress.'
            : 'Create subject assessments and manage student marks for your assigned classes.'}
        </p>
      </div>

      <AcademicAssessmentManager role={dashboardRole} />
    </div>
  );
}
