import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import { connection, NextResponse } from 'next/server';

export async function GET() {
  await connection();

  try {
const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Authentication required.' },
        { status: 401 }
      );
    }

    if (String(session.user.role ?? '').trim().toLowerCase() !== 'admin') {
      return NextResponse.json(
        { error: 'Only administrators can view parent accounts.' },
        { status: 403 }
      );
    }

    const parents = await prisma.user.findMany({
      where: {
        role: 'parent',
      },
      orderBy: {
        email: 'asc',
      },
      select: {
        id: true,
        email: true,
      },
    });

    return NextResponse.json({ parents });
  } catch (error: unknown) {
    console.error('Parent account retrieval failed:', error);

    return NextResponse.json(
      { error: 'Failed to retrieve parent accounts.' },
      { status: 500 }
    );
  }
}
