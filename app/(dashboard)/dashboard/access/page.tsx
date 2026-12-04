import type { Metadata } from 'next';
import { auth } from '@/auth';

export const instant = false;

export const metadata: Metadata = {
  title: 'Account Access',
};

export default async function AccountAccessPage() {
  const session = await auth();

  const role = String(session?.user?.role ?? 'user');
  const displayRole =
    role.charAt(0).toUpperCase() + role.slice(1).toLowerCase();

  return (
    <div className="mx-auto mt-16 max-w-2xl rounded-xl bg-white p-8 shadow">
      <h1 className="text-2xl font-bold text-slate-800">
        Welcome to Highway SMS
      </h1>

      <p className="mt-3 text-slate-600">
        You are signed in as a {displayRole}.
      </p>

      <p className="mt-4 text-slate-600">
        Your role-specific dashboard is not yet available. Please check
        back when the relevant modules have been implemented.
      </p>
    </div>
  );
}
