'use client';

import Link from 'next/link';
import { useEffect } from 'react';

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Dashboard error:', error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] min-w-0 flex-col items-center justify-center rounded-lg bg-white p-5 text-center shadow sm:p-8">
      <h2 className="text-2xl font-bold text-red-600 mb-4">
        Something went wrong!
      </h2>
      <p className="text-gray-600 mb-6">
        We couldn&apos;t load the dashboard data. This might be a temporary
        database issue.
      </p>
      <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded bg-blue-600 px-6 py-2 font-semibold text-white hover:bg-blue-700"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="rounded border border-gray-300 px-6 py-2 font-semibold hover:bg-gray-50"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
