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
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role={role} />
      <main className="flex-1 p-4 pt-16 md:p-8">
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

