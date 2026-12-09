import { auth } from '@/auth';
import Sidebar from '@/components/Sidebar';
import {
  AcademicPeriodProvider,
  AcademicPeriodSelector,
} from '@/components/AcademicPeriodProvider';

export const instant = false;

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  const role = session?.user?.role ?? '';

  return (
    <div className="flex min-h-screen min-w-0 bg-slate-50">
      <Sidebar role={role} />
      <main className="w-full min-w-0 flex-1 p-4 pt-16 sm:p-6 sm:pt-16 md:p-8">
        {['admin', 'teacher', 'bursar'].includes(role) ? (
          <AcademicPeriodProvider>
            <AcademicPeriodSelector />
            {children}
          </AcademicPeriodProvider>
        ) : (
          children
        )}
      </main>
    </div>
  );
}

