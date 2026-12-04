import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';
import { unstable_rethrow } from 'next/navigation';

function isRecord(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value)
  );
}

function positiveId(value: unknown): number | null {
  const id = typeof value === 'string' ? Number(value) : value;

  return (
    typeof id === 'number' &&
    Number.isSafeInteger(id) &&
    id > 0
  ) ? id : null;
}

function dateOnly(value: Date): string {
  return value.toISOString().slice(0, 10);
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
        { error: 'Only administrators can activate academic terms.' },
        { status: 403 }
      );
    }

    const actorId = positiveId(session.user.id);

    if (actorId === null) {
      return NextResponse.json(
        { error: 'Invalid authenticated user.' },
        { status: 401 }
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

    const academicYearId = positiveId(body.academicYearId);
    const termId = positiveId(body.termId);

    if (academicYearId === null || termId === null) {
      return NextResponse.json(
        { error: 'Valid academic year and term IDs are required.' },
        { status: 400 }
      );
    }

    const result = await prisma.$transaction(async (transaction) => {
      // Serialize calendar transitions with the same lock used by
      // the academic calendar database integrity triggers.
      await transaction.$queryRaw`
        SELECT pg_advisory_xact_lock(741852963)::text
      `;

      const targetYear = await transaction.academicYear.findUnique({
        where: { id: academicYearId },
        include: {
          terms: {
            orderBy: { termNumber: 'asc' },
          },
        },
      });

      if (!targetYear) {
        throw new Error('ACADEMIC_YEAR_NOT_FOUND');
      }

      if (targetYear.isClosed) {
        throw new Error('ACADEMIC_YEAR_CLOSED');
      }

      if (
        targetYear.terms.length !== 3 ||
        targetYear.terms.some(
          (term, index) => term.termNumber !== index + 1
        )
      ) {
        throw new Error('ACADEMIC_YEAR_INCOMPLETE');
      }

      const targetTerm = targetYear.terms.find(
        (term) => term.id === termId
      );

      if (!targetTerm) {
        throw new Error('TERM_NOT_IN_ACADEMIC_YEAR');
      }

      const currentYears = await transaction.academicYear.findMany({
        where: { isCurrent: true },
        include: {
          terms: {
            where: { isActive: true },
          },
        },
      });

      const previousActiveTerms = await transaction.academicTerm.findMany({
        where: { isActive: true },
        include: {
          academicYear: {
            select: {
              id: true,
              year: true,
              isCurrent: true,
            },
          },
        },
      });

      const previousCurrentYear = currentYears[0] ?? null;
      const previousActiveTerm = previousActiveTerms[0] ?? null;

      if (targetYear.isCurrent && targetTerm.isActive) {
        return {
          alreadyActive: true,
          academicYear: targetYear,
        };
      }

      const oldValues = {
        currentYear: previousCurrentYear
          ? {
              id: previousCurrentYear.id,
              year: previousCurrentYear.year,
              isCurrent: previousCurrentYear.isCurrent,
              isClosed: previousCurrentYear.isClosed,
            }
          : null,
        activeTerm: previousActiveTerm
          ? {
              id: previousActiveTerm.id,
              termNumber: previousActiveTerm.termNumber,
              startDate: dateOnly(previousActiveTerm.startDate),
              endDate: dateOnly(previousActiveTerm.endDate),
              academicYearId: previousActiveTerm.academicYearId,
              academicYear: previousActiveTerm.academicYear.year,
            }
          : null,
      };

      // Step 1: Deactivate the previous active term.
      if (previousActiveTerm) {
        await transaction.academicTerm.update({
          where: { id: previousActiveTerm.id },
          data: { isActive: false },
        });
      }

      // Step 2: Close the previous current year when switching years.
      if (
        previousCurrentYear &&
        previousCurrentYear.id !== targetYear.id
      ) {
        await transaction.academicYear.update({
          where: { id: previousCurrentYear.id },
          data: {
            isCurrent: false,
            isClosed: true,
          },
        });
      }

      // Step 3: Make the target year current.
      if (!targetYear.isCurrent) {
        await transaction.academicYear.update({
          where: { id: targetYear.id },
          data: { isCurrent: true },
        });
      }

      // Step 4: Activate the selected term.
      await transaction.academicTerm.update({
        where: { id: targetTerm.id },
        data: { isActive: true },
      });

      const updatedYear = await transaction.academicYear.findUnique({
        where: { id: targetYear.id },
        include: {
          terms: {
            orderBy: { termNumber: 'asc' },
          },
        },
      });

      if (!updatedYear) {
        throw new Error('UPDATED_ACADEMIC_YEAR_NOT_FOUND');
      }

      await transaction.academicCalendarAudit.create({
        data: {
          actorId,
          action: 'ACTIVATE',
          entityType: 'AcademicTerm',
          entityId: targetTerm.id,
          oldValues,
          newValues: {
            currentYear: {
              id: updatedYear.id,
              year: updatedYear.year,
              isCurrent: updatedYear.isCurrent,
              isClosed: updatedYear.isClosed,
            },
            activeTerm: {
              id: targetTerm.id,
              termNumber: targetTerm.termNumber,
              startDate: dateOnly(targetTerm.startDate),
              endDate: dateOnly(targetTerm.endDate),
              academicYearId: updatedYear.id,
              academicYear: updatedYear.year,
            },
            previousYearClosed:
              previousCurrentYear !== null &&
              previousCurrentYear.id !== targetYear.id,
          },
        },
      });

      return {
        alreadyActive: false,
        academicYear: updatedYear,
      };
    });

    return NextResponse.json({
      message: result.alreadyActive
        ? 'The selected academic term is already active.'
        : 'Academic year and term activated successfully.',
      academicYear: result.academicYear,
      alreadyActive: result.alreadyActive,
    });
  } catch (error: unknown) {
    unstable_rethrow(error);

    if (error instanceof Error) {
      const errors: Record<string, { message: string; status: number }> = {
        ACADEMIC_YEAR_NOT_FOUND: {
          message: 'The requested academic year was not found.',
          status: 404,
        },
        ACADEMIC_YEAR_CLOSED: {
          message: 'Closed historical academic years cannot be reactivated.',
          status: 409,
        },
        ACADEMIC_YEAR_INCOMPLETE: {
          message: 'The academic year must contain exactly three correctly numbered terms.',
          status: 409,
        },
        TERM_NOT_IN_ACADEMIC_YEAR: {
          message: 'The selected term does not belong to the specified academic year.',
          status: 400,
        },
      };

      const knownError = errors[error.message];

      if (knownError) {
        return NextResponse.json(
          { error: knownError.message },
          { status: knownError.status }
        );
      }
    }

    console.error('Academic term activation failed:', error);

    return NextResponse.json(
      { error: 'Academic term activation failed. No calendar changes were committed.' },
      { status: 400 }
    );
  }
}
