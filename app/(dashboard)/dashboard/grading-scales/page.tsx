import type { Metadata } from 'next';
import { auth } from '@/auth';
import { connection } from 'next/server';
import { redirect } from 'next/navigation';
import GradingScaleManager from '@/components/GradingScaleManager';

export const metadata: Metadata = {
  title: 'Grading Scales | Highway SMS',
};

export const instant = false;

export default async function GradingScalesPage() {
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
          Grading Scales
        </h1>
        <p className="mt-2 text-slate-500">
          Configure academic grade boundaries and remarks for teachers to use when recording student results.
        </p>
      </div>

      <GradingScaleManager />
    </div>
  );
}
