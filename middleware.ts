import { auth } from '@/auth';
import { NextResponse } from 'next/server';

export default auth((req) => {
  const pathname = req.nextUrl.pathname;
  const isOnDashboard = pathname.startsWith('/dashboard');

  if (!isOnDashboard) {
    return NextResponse.next();
  }

  if (!req.auth) {
    return NextResponse.redirect(new URL('/login', req.nextUrl));
  }

  const role = String(req.auth.user?.role ?? '')
    .trim()
    .toLowerCase();

  // Admin has access to every authenticated application page.
  if (role === 'admin') {
    return NextResponse.next();
  }

  // Bursars may access only the fee management section.
  if (role === 'bursar') {
    const isFeePage =
      pathname === '/dashboard/fees' ||
      pathname.startsWith('/dashboard/fees/');

    if (isFeePage) {
      return NextResponse.next();
    }

    return NextResponse.redirect(
      new URL('/dashboard/fees', req.nextUrl)
    );
  }

  // Teachers may access their dashboard, temporary access page,
  // and their own assigned student records.
  if (role === 'teacher') {
    const isMyStudentsPage =
      pathname === '/dashboard/my-students' ||
      pathname.startsWith('/dashboard/my-students/');

    const isAssessmentsPage =
      pathname === '/dashboard/assessments' ||
      pathname.startsWith('/dashboard/assessments/');

    const isAttendancePage =
      pathname === '/dashboard/attendance' ||
      pathname.startsWith('/dashboard/attendance/');

    if (
      pathname === '/dashboard' ||
      pathname === '/dashboard/access' ||
      isMyStudentsPage ||
      isAssessmentsPage ||
      isAttendancePage
    ) {
      return NextResponse.next();
    }

    return NextResponse.redirect(
      new URL('/dashboard', req.nextUrl)
    );
  }

  // Parents can access their dedicated parent dashboard.
  if (role === 'parent') {
    if (pathname === '/dashboard') {
      return NextResponse.next();
    }

    return NextResponse.redirect(
      new URL('/dashboard', req.nextUrl)
    );
  }

  // Unknown or unassigned roles receive no access to application pages.
  return NextResponse.redirect(
    new URL('/login', req.nextUrl)
  );
});

export const config = {
  runtime: 'nodejs',
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};



