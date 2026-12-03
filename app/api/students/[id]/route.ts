import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';

async function requireAdmin() {
  const session = await auth();

  if (!session?.user) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    );
  }

  if (session.user.role !== 'admin') {
    return NextResponse.json(
      { error: 'Forbidden' },
      { status: 403 }
    );
  }

  return null;
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const authorizationError = await requireAdmin();

  if (authorizationError) {
    return authorizationError;
  }

  const resolvedParams = await params;
  const id = Number(resolvedParams.id);

  if (!Number.isSafeInteger(id) || id <= 0) {
    return NextResponse.json(
      { error: 'Invalid id format' },
      { status: 400 }
    );
  }

  try {
    const student = await prisma.student.findUnique({
      where: { id },
      include: {
        guardian: true,
        marks: true,
        attendance: true,
        fees: true,
      },
    });

    if (!student) {
      return NextResponse.json(
        { error: 'Student not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(student);
  } catch {
    return NextResponse.json(
      { error: 'Failed to fetch student' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const authorizationError = await requireAdmin();

  if (authorizationError) {
    return authorizationError;
  }

  const resolvedParams = await params;
  const id = Number(resolvedParams.id);

  if (!Number.isSafeInteger(id) || id <= 0) {
    return NextResponse.json(
      { error: 'Invalid id format' },
      { status: 400 }
    );
  }

  try {
    const body = await request.json();

    if (
      !body ||
      typeof body !== 'object' ||
      Array.isArray(body)
    ) {
      return NextResponse.json(
        { error: 'Invalid request body' },
        { status: 400 }
      );
    }

    const allowedFields = [
      'firstName',
      'lastName',
      'class',
      'stream',
      'guardianId',
      'isArchived',
    ] as const;

    const data: Record<string, string | number | boolean> = {};

    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(body, field)) {
        const value = body[field];

        if (field === 'guardianId') {
          if (!Number.isSafeInteger(Number(value)) || Number(value) <= 0) {
            return NextResponse.json(
              { error: 'Invalid guardian ID' },
              { status: 400 }
            );
          }

          data[field] = Number(value);
          continue;
        }

        if (field === 'isArchived') {
          if (typeof value !== 'boolean') {
            return NextResponse.json(
              { error: 'Invalid archive status' },
              { status: 400 }
            );
          }

          data[field] = value;
          continue;
        }

        if (typeof value !== 'string' || !value.trim()) {
          return NextResponse.json(
            { error: `Invalid ${field}` },
            { status: 400 }
          );
        }

        data[field] = value.trim();
      }
    }

    if (Object.keys(data).length === 0) {
      return NextResponse.json(
        { error: 'No valid fields supplied' },
        { status: 400 }
      );
    }

    const student = await prisma.student.update({
      where: { id },
      data,
    });

    return NextResponse.json(student);
  } catch {
    return NextResponse.json(
      { error: 'Failed to update student' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const authorizationError = await requireAdmin();

  if (authorizationError) {
    return authorizationError;
  }

  const resolvedParams = await params;
  const id = Number(resolvedParams.id);

  if (!Number.isSafeInteger(id) || id <= 0) {
    return NextResponse.json(
      { error: 'Invalid id format' },
      { status: 400 }
    );
  }

  try {
    await prisma.student.update({
      where: { id },
      data: { isArchived: true },
    });

    return NextResponse.json({
      message: 'Student archived successfully',
    });
  } catch {
    return NextResponse.json(
      { error: 'Failed to archive student' },
      { status: 500 }
    );
  }
}