import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import { Prisma } from '@/src/generated/prisma/client';
import { NextResponse } from 'next/server';
import { unstable_rethrow } from 'next/navigation';

interface GradeBandInput {
  grade: string;
  minimumPercent: number;
  maximumPercent: number;
  remark: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value)
  );
}

function parsePercent(value: unknown): number | null {
  const text = String(value);

  if (!/^(?:0|[1-9]\d?)(?:\.\d{1,2})?$|^100(?:\.0{1,2})?$/.test(text)) {
    return null;
  }

  const numeric = Number(text);

  if (!Number.isFinite(numeric) || numeric < 0 || numeric > 100) {
    return null;
  }

  return Math.round(numeric * 100);
}

function validateBands(value: unknown): GradeBandInput[] | null {
  if (!Array.isArray(value) || value.length < 2 || value.length > 20) {
    return null;
  }

  const bands: GradeBandInput[] = [];

  for (const item of value) {
    if (!isRecord(item)) {
      return null;
    }

    const grade =
      typeof item.grade === 'string' ? item.grade.trim() : '';

    const remark =
      typeof item.remark === 'string' ? item.remark.trim() : '';

    const minimum = parsePercent(item.minimumPercent);
    const maximum = parsePercent(item.maximumPercent);

    if (
      !grade ||
      grade.length > 10 ||
      !remark ||
      remark.length > 150 ||
      minimum === null ||
      maximum === null ||
      minimum > maximum
    ) {
      return null;
    }

    bands.push({
      grade,
      minimumPercent: minimum / 100,
      maximumPercent: maximum / 100,
      remark,
    });
  }

  const normalizedGrades = bands.map((band) => band.grade.toLowerCase());

  if (new Set(normalizedGrades).size !== bands.length) {
    return null;
  }

  const sorted = [...bands].sort(
    (a, b) => a.minimumPercent - b.minimumPercent
  );

  let expectedMinimum = 0;

  for (const band of sorted) {
    const minimum = Math.round(band.minimumPercent * 100);
    const maximum = Math.round(band.maximumPercent * 100);

    if (minimum !== expectedMinimum || maximum < minimum) {
      return null;
    }

    expectedMinimum = maximum + 1;
  }

  if (expectedMinimum !== 10001) {
    return null;
  }

  return sorted;
}

function isUniqueConstraintError(error: unknown): boolean {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === 'P2002'
  );
}

function isPositiveInteger(value: unknown): value is number {
  return (
    typeof value === 'number' &&
    Number.isSafeInteger(value) &&
    value > 0
  );
}

function isForeignKeyConstraintError(error: unknown): boolean {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === 'P2003'
  );
}

export async function GET() {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Authentication required.' },
        { status: 401 }
      );
    }

    const role = String(session.user.role ?? '').trim().toLowerCase();

    if (!['admin', 'teacher'].includes(role)) {
      return NextResponse.json(
        { error: 'You are not authorised to view grading scales.' },
        { status: 403 }
      );
    }

    const gradingScales = await prisma.gradingScale.findMany({
      orderBy: { name: 'asc' },
      include: {
        gradeBands: {
          orderBy: { minimumPercent: 'asc' },
        },
        _count: {
          select: { assessments: true },
        },
      },
    });

    return NextResponse.json({
      gradingScales: gradingScales.map((scale) => ({
        id: scale.id,
        name: scale.name,
        description: scale.description,
        assessmentCount: scale._count.assessments,
        gradeBands: scale.gradeBands.map((band) => ({
          id: band.id,
          grade: band.grade,
          minimumPercent: band.minimumPercent.toFixed(2),
          maximumPercent: band.maximumPercent.toFixed(2),
          remark: band.remark,
        })),
      })),
      total: gradingScales.length,
    });
  } catch (error: unknown) {
    unstable_rethrow(error);

    console.error('Grading scale retrieval failed:', error);

    return NextResponse.json(
      { error: 'An unexpected error occurred while retrieving grading scales.' },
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
        { error: 'Only administrators can create grading scales.' },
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

    if (!isRecord(body)) {
      return NextResponse.json(
        { error: 'Invalid request body.' },
        { status: 400 }
      );
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';

    const description =
      typeof body.description === 'string'
        ? body.description.trim()
        : '';

    if (!name || name.length > 100) {
      return NextResponse.json(
        { error: 'Grading scale name is required and cannot exceed 100 characters.' },
        { status: 400 }
      );
    }

    if (description.length > 500) {
      return NextResponse.json(
        { error: 'Description cannot exceed 500 characters.' },
        { status: 400 }
      );
    }

    const gradeBands = validateBands(body.gradeBands);

    if (!gradeBands) {
      return NextResponse.json(
        {
          error:
            'Provide 2–20 unique grade bands covering 0% to 100% without gaps or overlaps. Each band needs a valid grade, percentage range and remark.',
        },
        { status: 400 }
      );
    }

    const gradingScale = await prisma.gradingScale.create({
      data: {
        name,
        description: description || null,
        gradeBands: {
          create: gradeBands.map((band) => ({
            grade: band.grade,
            minimumPercent: new Prisma.Decimal(
              band.minimumPercent.toFixed(2)
            ),
            maximumPercent: new Prisma.Decimal(
              band.maximumPercent.toFixed(2)
            ),
            remark: band.remark,
          })),
        },
      },
      include: {
        gradeBands: {
          orderBy: { minimumPercent: 'asc' },
        },
      },
    });

    return NextResponse.json(
      {
        message: 'Grading scale created successfully.',
        gradingScale: {
          id: gradingScale.id,
          name: gradingScale.name,
          description: gradingScale.description,
          gradeBands: gradingScale.gradeBands.map((band) => ({
            id: band.id,
            grade: band.grade,
            minimumPercent: band.minimumPercent.toFixed(2),
            maximumPercent: band.maximumPercent.toFixed(2),
            remark: band.remark,
          })),
        },
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    unstable_rethrow(error);

    if (isUniqueConstraintError(error)) {
      return NextResponse.json(
        { error: 'A grading scale with this name already exists.' },
        { status: 409 }
      );
    }

    console.error('Grading scale creation failed:', error);

    return NextResponse.json(
      { error: 'An unexpected error occurred while creating the grading scale.' },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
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
        { error: 'Only administrators can update grading scales.' },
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

    if (!isRecord(body)) {
      return NextResponse.json(
        { error: 'Invalid request body.' },
        { status: 400 }
      );
    }

    const id = body.id;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const description =
      typeof body.description === 'string'
        ? body.description.trim()
        : '';

    if (!isPositiveInteger(id)) {
      return NextResponse.json(
        { error: 'A valid grading scale ID is required.' },
        { status: 400 }
      );
    }

    if (!name || name.length > 100) {
      return NextResponse.json(
        { error: 'Grading scale name is required and cannot exceed 100 characters.' },
        { status: 400 }
      );
    }

    if (description.length > 500) {
      return NextResponse.json(
        { error: 'Description cannot exceed 500 characters.' },
        { status: 400 }
      );
    }

    const gradeBands = validateBands(body.gradeBands);

    if (!gradeBands) {
      return NextResponse.json(
        {
          error:
            'Provide 2–20 unique grade bands covering 0% to 100% without gaps or overlaps. Each band needs a valid grade, percentage range and remark.',
        },
        { status: 400 }
      );
    }

    const gradingScale = await prisma.gradingScale.update({
      where: { id },
      data: {
        name,
        description: description || null,
        gradeBands: {
          deleteMany: {},
          create: gradeBands.map((band) => ({
            grade: band.grade,
            minimumPercent: new Prisma.Decimal(
              band.minimumPercent.toFixed(2)
            ),
            maximumPercent: new Prisma.Decimal(
              band.maximumPercent.toFixed(2)
            ),
            remark: band.remark,
          })),
        },
      },
      include: {
        gradeBands: {
          orderBy: { minimumPercent: 'asc' },
        },
      },
    });

    return NextResponse.json({
      message: 'Grading scale updated successfully.',
      gradingScale: {
        id: gradingScale.id,
        name: gradingScale.name,
        description: gradingScale.description,
        gradeBands: gradingScale.gradeBands.map((band) => ({
          id: band.id,
          grade: band.grade,
          minimumPercent: band.minimumPercent.toFixed(2),
          maximumPercent: band.maximumPercent.toFixed(2),
          remark: band.remark,
        })),
      },
    });
  } catch (error: unknown) {
    unstable_rethrow(error);

    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      return NextResponse.json(
        { error: 'Grading scale not found.' },
        { status: 404 }
      );
    }

    if (isUniqueConstraintError(error)) {
      return NextResponse.json(
        { error: 'A grading scale with this name already exists.' },
        { status: 409 }
      );
    }

    console.error('Grading scale update failed:', error);

    return NextResponse.json(
      { error: 'An unexpected error occurred while updating the grading scale.' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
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
        { error: 'Only administrators can delete grading scales.' },
        { status: 403 }
      );
    }

    const id = Number(new URL(request.url).searchParams.get('id'));

    if (!Number.isSafeInteger(id) || id <= 0) {
      return NextResponse.json(
        { error: 'A valid grading scale ID is required.' },
        { status: 400 }
      );
    }

    const result = await prisma.$transaction(async (transaction) => {
      const gradingScale = await transaction.gradingScale.findUnique({
        where: { id },
        select: {
          id: true,
          _count: { select: { assessments: true } },
        },
      });

      if (!gradingScale) {
        return 'not-found';
      }

      if (gradingScale._count.assessments > 0) {
        return 'has-assessments';
      }

      await transaction.gradingScale.delete({ where: { id } });

      return 'deleted';
    });

    if (result === 'not-found') {
      return NextResponse.json(
        { error: 'Grading scale not found.' },
        { status: 404 }
      );
    }

    if (result === 'has-assessments') {
      return NextResponse.json(
        {
          error:
            'This grading scale cannot be deleted because academic assessments use it.',
        },
        { status: 409 }
      );
    }

    return NextResponse.json({
      message: 'Grading scale deleted successfully.',
    });
  } catch (error: unknown) {
    unstable_rethrow(error);

    if (isForeignKeyConstraintError(error)) {
      return NextResponse.json(
        {
          error:
            'This grading scale cannot be deleted because academic assessments use it.',
        },
        { status: 409 }
      );
    }

    console.error('Grading scale deletion failed:', error);

    return NextResponse.json(
      { error: 'An unexpected error occurred while deleting the grading scale.' },
      { status: 500 }
    );
  }
}
