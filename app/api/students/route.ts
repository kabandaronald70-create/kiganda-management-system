import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';

const VALID_CLASSES = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6'];

export async function GET() {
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
        { error: 'Only administrators can view student records.' },
        { status: 403 }
      );
    }

    const students = await prisma.student.findMany({
      orderBy: { id: 'desc' },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        class: true,
        stream: true,
        isArchived: true,
        guardian: {
          select: {
            id: true,
            email: true,
          },
        },
      },
    });

    return NextResponse.json(students);
  } catch (error: unknown) {
    console.error('Student retrieval failed:', error);

    return NextResponse.json(
      { error: 'Failed to fetch students.' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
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
        { error: 'Only administrators can create student records.' },
        { status: 403 }
      );
    }

    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: 'Request body must contain valid JSON.' },
        { status: 400 }
      );
    }

    if (
      typeof body !== 'object' ||
      body === null ||
      Array.isArray(body)
    ) {
      return NextResponse.json(
        { error: 'Invalid request body.' },
        { status: 400 }
      );
    }

    const data = body as Record<string, unknown>;

    const firstName =
      typeof data.firstName === 'string' ? data.firstName.trim() : '';
    const lastName =
      typeof data.lastName === 'string' ? data.lastName.trim() : '';
    const studentClass =
      typeof data.class === 'string' ? data.class.trim() : '';
    const stream =
      typeof data.stream === 'string' ? data.stream.trim() : '';
    const guardianId = data.guardianId;

    if (
      !firstName ||
      firstName.length > 100 ||
      !lastName ||
      lastName.length > 100 ||
      !studentClass ||
      !stream ||
      stream.length > 50
    ) {
      return NextResponse.json(
        { error: 'Provide valid first name, last name, class and stream.' },
        { status: 400 }
      );
    }

    if (!VALID_CLASSES.includes(studentClass)) {
      return NextResponse.json(
        { error: 'Select a valid student class.' },
        { status: 400 }
      );
    }

    if (
      typeof guardianId !== 'number' ||
      !Number.isSafeInteger(guardianId) ||
      guardianId <= 0
    ) {
      return NextResponse.json(
        { error: 'Select a valid parent or guardian.' },
        { status: 400 }
      );
    }

    const guardian = await prisma.user.findFirst({
      where: {
        id: guardianId,
        role: 'parent',
      },
      select: {
        id: true,
      },
    });

    if (!guardian) {
      return NextResponse.json(
        { error: 'The selected guardian account does not exist or is not a parent account.' },
        { status: 400 }
      );
    }

    const student = await prisma.student.create({
      data: {
        firstName,
        lastName,
        class: studentClass,
        stream,
        guardianId: guardian.id,
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        class: true,
        stream: true,
        guardianId: true,
      },
    });

    return NextResponse.json(student, { status: 201 });
  } catch (error: unknown) {
    console.error('Student creation failed:', error);

    return NextResponse.json(
      { error: 'Failed to create student.' },
      { status: 500 }
    );
  }
}
