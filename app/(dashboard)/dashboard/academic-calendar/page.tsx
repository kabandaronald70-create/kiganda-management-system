import type { Metadata } from 'next';
import { auth } from '@/auth';
import { connection } from 'next/server';
import { redirect } from 'next/navigation';
import AcademicCalendarManager from '@/components/AcademicCalendarManager';

export const metadata: Metadata = {
  title: 'Academic Calendar | Highway SMS',
};

export const instant = false;

export default async function AcademicCalendarPage() {
  await connection();

  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  if (String(session.user.role ?? '').trim().toLowerCase() !== 'admin') {
    redirect('/dashboard');
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Academic Calendar
        </h1>
        <p className="mt-2 text-slate-500">
          Configure academic years, manage term dates, activate the current
          academic period and review calendar changes.
        </p>
      </div>

      <AcademicCalendarManager />
    </div>
  );
}
