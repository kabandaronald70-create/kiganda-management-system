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

    if (!['admin', 'bursar'].includes(session.user.role)) {
      return NextResponse.json(
        { error: 'You are not authorised to access student fee records.' },
        { status: 403 }
      );
    }

    const students = await prisma.student.findMany({
      where: {
        isArchived: false,
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        class: true,
      },
      orderBy: [
        { firstName: 'asc' },
        { lastName: 'asc' },
      ],
    });

    return NextResponse.json({
      students,
      total: students.length,
    });
  } catch (error) {
    unstable_rethrow(error);
    console.error('Fee student lookup failed:', error);

    return NextResponse.json(
      { error: 'Failed to retrieve students for fee payments.' },
      { status: 500 }
    );
  }
}