import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';
import { unstable_rethrow } from 'next/navigation';

export async function GET() {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Authentication required.' },
        { status: 401 }
      );
    }

    const academicYears = await prisma.academicYear.findMany({
      orderBy: { year: 'desc' },
      select: {
        id: true,
        year: true,
        startDate: true,
        endDate: true,
        isCurrent: true,
        isClosed: true,
        terms: {
          orderBy: { termNumber: 'asc' },
          select: {
            id: true,
            termNumber: true,
            startDate: true,
            endDate: true,
            isActive: true,
          },
        },
      },
    });

    const currentYear = academicYears.find((year) => year.isCurrent);

    const activeTerm = currentYear?.terms.find(
      (term) => term.isActive
    ) ?? null;

    return NextResponse.json({
      configured: academicYears.length > 0,
      academicYears,
      currentAcademicYear: currentYear
        ? {
            id: currentYear.id,
            year: currentYear.year,
          }
        : null,
      activeTerm: activeTerm
        ? {
            id: activeTerm.id,
            termNumber: activeTerm.termNumber,
            name: `Term ${activeTerm.termNumber}`,
            startDate: activeTerm.startDate,
            endDate: activeTerm.endDate,
          }
        : null,
    });
  } catch (error: unknown) {
    unstable_rethrow(error);

    console.error('Academic calendar context retrieval failed:', error);

    return NextResponse.json(
      {
        error: 'An unexpected error occurred while retrieving academic calendar information.',
      },
      { status: 500 }
    );
  }
}
