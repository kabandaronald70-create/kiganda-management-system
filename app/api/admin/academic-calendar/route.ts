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

    if (String(session.user.role ?? '').trim().toLowerCase() !== 'admin') {
      return NextResponse.json(
        { error: 'Only administrators can access the academic calendar.' },
        { status: 403 }
      );
    }

    const [academicYears, auditRecords] = await Promise.all([
      prisma.academicYear.findMany({
        orderBy: { year: 'desc' },
        include: {
          terms: {
            orderBy: { termNumber: 'asc' },
          },
        },
      }),

      prisma.academicCalendarAudit.findMany({
        orderBy: { createdAt: 'desc' },
        take: 50,
        select: {
          id: true,
          actorId: true,
          action: true,
          entityType: true,
          entityId: true,
          oldValues: true,
          newValues: true,
          createdAt: true,
        },
      }),
    ]);

    return NextResponse.json({
      academicYears,
      auditRecords,
      totalYears: academicYears.length,
      totalAuditRecords: auditRecords.length,
    });
  } catch (error: unknown) {
    unstable_rethrow(error);

    console.error('Academic calendar retrieval failed:', error);

    return NextResponse.json(
      { error: 'An unexpected error occurred while retrieving the academic calendar.' },
      { status: 500 }
    );
  }
}


function isRecord(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value)
  );
}

function isValidDateString(value: unknown): value is string {
  if (
    typeof value !== 'string' ||
    !/^\d{4}-\d{2}-\d{2}$/.test(value)
  ) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);

  return (
    !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value
  );
}

function positiveUserId(value: unknown): number | null {
  const id = typeof value === 'string' ? Number(value) : value;

  return (
    typeof id === 'number' &&
    Number.isSafeInteger(id) &&
    id > 0
  ) ? id : null;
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
        { error: 'Only administrators can create academic years.' },
        { status: 403 }
      );
    }

    const actorId = positiveUserId(session.user.id);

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

    const year = body.year;
    const startDate = body.startDate;
    const endDate = body.endDate;
    const submittedTerms = body.terms;

    if (
      typeof year !== 'number' ||
      !Number.isSafeInteger(year) ||
      year < 1900 ||
      year > 2200
    ) {
      return NextResponse.json(
        { error: 'Enter a valid academic year between 1900 and 2200.' },
        { status: 400 }
      );
    }

    if (
      !isValidDateString(startDate) ||
      !isValidDateString(endDate) ||
      startDate >= endDate
    ) {
      return NextResponse.json(
        { error: 'Provide a valid academic year start and end date.' },
        { status: 400 }
      );
    }

    if (!Array.isArray(submittedTerms) || submittedTerms.length !== 3) {
      return NextResponse.json(
        { error: 'An academic year must contain exactly three terms.' },
        { status: 400 }
      );
    }

    const terms: {
      termNumber: number;
      startDate: string;
      endDate: string;
    }[] = [];

    for (const item of submittedTerms) {
      if (!isRecord(item)) {
        return NextResponse.json(
          { error: 'Invalid term information.' },
          { status: 400 }
        );
      }

      if (
        typeof item.termNumber !== 'number' ||
        !Number.isSafeInteger(item.termNumber) ||
        !isValidDateString(item.startDate) ||
        !isValidDateString(item.endDate) ||
        item.startDate >= item.endDate
      ) {
        return NextResponse.json(
          { error: 'Each term must have a valid number, start date and end date.' },
          { status: 400 }
        );
      }

      if (
        item.startDate < startDate ||
        item.endDate > endDate
      ) {
        return NextResponse.json(
          { error: 'Every term must fall within the academic year dates.' },
          { status: 400 }
        );
      }

      terms.push({
        termNumber: item.termNumber,
        startDate: item.startDate,
        endDate: item.endDate,
      });
    }

    terms.sort((a, b) => a.termNumber - b.termNumber);

    if (
      terms.some((term, index) => term.termNumber !== index + 1)
    ) {
      return NextResponse.json(
        { error: 'Terms must be numbered exactly 1, 2 and 3.' },
        { status: 400 }
      );
    }

    for (let index = 1; index < terms.length; index += 1) {
      if (terms[index].startDate <= terms[index - 1].endDate) {
        return NextResponse.json(
          { error: 'Terms must be chronological and must not overlap.' },
          { status: 400 }
        );
      }
    }

    const result = await prisma.$transaction(async (transaction) => {
      const academicYear = await transaction.academicYear.create({
        data: {
          year,
          startDate: new Date(`${startDate}T00:00:00.000Z`),
          endDate: new Date(`${endDate}T00:00:00.000Z`),
          isCurrent: false,
          isClosed: false,
          terms: {
            create: terms.map((term) => ({
              termNumber: term.termNumber,
              startDate: new Date(`${term.startDate}T00:00:00.000Z`),
              endDate: new Date(`${term.endDate}T00:00:00.000Z`),
              isActive: false,
            })),
          },
        },
        include: {
          terms: {
            orderBy: { termNumber: 'asc' },
          },
        },
      });

      await transaction.academicCalendarAudit.create({
        data: {
          actorId,
          action: 'CREATE',
          entityType: 'AcademicYear',
          entityId: academicYear.id,
          newValues: {
            year: academicYear.year,
            startDate,
            endDate,
            terms: terms.map((term) => ({
              termNumber: term.termNumber,
              startDate: term.startDate,
              endDate: term.endDate,
            })),
          },
        },
      });

      return academicYear;
    });

    return NextResponse.json(
      {
        message: 'Academic year and its three terms were created successfully.',
        academicYear: result,
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    unstable_rethrow(error);

    if (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      error.code === 'P2002'
    ) {
      return NextResponse.json(
        { error: 'An academic year with this year number already exists.' },
        { status: 409 }
      );
    }

    console.error('Academic year creation failed:', error);

    return NextResponse.json(
      { error: 'Academic year creation failed. Check the dates and try again.' },
      { status: 400 }
    );
  }
}


class AcademicCalendarUpdateError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'AcademicCalendarUpdateError';
    this.status = status;
  }
}

function dateOnly(value: Date): string {
  return value.toISOString().slice(0, 10);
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
        { error: 'Only administrators can edit academic calendars.' },
        { status: 403 }
      );
    }

    const actorId = positiveUserId(session.user.id);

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

    const academicYearId = positiveUserId(body.academicYearId);
    const startDate = body.startDate;
    const endDate = body.endDate;
    const submittedTerms = body.terms;

    if (academicYearId === null) {
      return NextResponse.json(
        { error: 'A valid academic year ID is required.' },
        { status: 400 }
      );
    }

    if (
      !isValidDateString(startDate) ||
      !isValidDateString(endDate) ||
      startDate >= endDate
    ) {
      return NextResponse.json(
        { error: 'Provide a valid academic year start and end date.' },
        { status: 400 }
      );
    }

    if (!Array.isArray(submittedTerms) || submittedTerms.length !== 3) {
      return NextResponse.json(
        { error: 'An academic year must retain exactly three terms.' },
        { status: 400 }
      );
    }

    const terms: {
      id: number;
      termNumber: number;
      startDate: string;
      endDate: string;
    }[] = [];

    for (const item of submittedTerms) {
      if (!isRecord(item)) {
        return NextResponse.json(
          { error: 'Invalid term information.' },
          { status: 400 }
        );
      }

      const id = positiveUserId(item.id);

      if (
        id === null ||
        typeof item.termNumber !== 'number' ||
        !Number.isSafeInteger(item.termNumber) ||
        !isValidDateString(item.startDate) ||
        !isValidDateString(item.endDate) ||
        item.startDate >= item.endDate
      ) {
        return NextResponse.json(
          { error: 'Each term requires its existing ID, number and valid dates.' },
          { status: 400 }
        );
      }

      if (
        item.startDate < startDate ||
        item.endDate > endDate
      ) {
        return NextResponse.json(
          { error: 'Every term must fall within the academic year dates.' },
          { status: 400 }
        );
      }

      terms.push({
        id,
        termNumber: item.termNumber,
        startDate: item.startDate,
        endDate: item.endDate,
      });
    }

    terms.sort((a, b) => a.termNumber - b.termNumber);

    if (terms.some((term, index) => term.termNumber !== index + 1)) {
      return NextResponse.json(
        { error: 'Terms must retain their existing numbers: 1, 2 and 3.' },
        { status: 400 }
      );
    }

    for (let index = 1; index < terms.length; index += 1) {
      if (terms[index].startDate <= terms[index - 1].endDate) {
        return NextResponse.json(
          { error: 'Terms must be chronological and must not overlap.' },
          { status: 400 }
        );
      }
    }

    const result = await prisma.$transaction(async (transaction) => {
      // Serialize calendar edits with activation and database integrity triggers.
      // Acquire the lock before reading isClosed to prevent stale-state updates.
      await transaction.$queryRaw`
        SELECT pg_advisory_xact_lock(741852963)::text
      `;

      const existingYear = await transaction.academicYear.findUnique({
        where: { id: academicYearId },
        include: {
          terms: {
            orderBy: { termNumber: 'asc' },
          },
        },
      });

      if (!existingYear) {
        throw new AcademicCalendarUpdateError(
          'The requested academic year was not found.',
          404
        );
      }

      if (existingYear.isClosed) {
        throw new AcademicCalendarUpdateError(
          'Closed historical academic years cannot be edited.',
          409
        );
      }

      if (existingYear.terms.length !== 3) {
        throw new AcademicCalendarUpdateError(
          'This academic year does not have exactly three existing terms.',
          409
        );
      }

      const existingTermIds = existingYear.terms
        .map((term) => term.id)
        .sort((a, b) => a - b);

      const submittedTermIds = terms
        .map((term) => term.id)
        .sort((a, b) => a - b);

      if (
        existingTermIds.some((id, index) => id !== submittedTermIds[index])
      ) {
        throw new AcademicCalendarUpdateError(
          'The submitted terms do not match the three existing terms.',
          400
        );
      }

      for (const submittedTerm of terms) {
        const existingTerm = existingYear.terms.find(
          (term) => term.id === submittedTerm.id
        );

        if (
          !existingTerm ||
          existingTerm.termNumber !== submittedTerm.termNumber
        ) {
          throw new AcademicCalendarUpdateError(
            'Term IDs and term numbers cannot be changed.',
            400
          );
        }
      }

      const oldYearStart = dateOnly(existingYear.startDate);
      const oldYearEnd = dateOnly(existingYear.endDate);

      const yearContainsOldTerms = existingYear.terms.every((term) => {
        const termStart = dateOnly(term.startDate);
        const termEnd = dateOnly(term.endDate);

        return termStart >= startDate && termEnd <= endDate;
      });

      const oldYearContainsNewTerms = terms.every((term) => {
        return term.startDate >= oldYearStart &&
          term.endDate <= oldYearEnd;
      });

      if (!yearContainsOldTerms && !oldYearContainsNewTerms) {
        throw new AcademicCalendarUpdateError(
          'These dates require an intermediate calendar adjustment. First save a valid intermediate year or term range, then apply the remaining changes.',
          400
        );
      }

      const oldValues = {
        year: existingYear.year,
        startDate: oldYearStart,
        endDate: oldYearEnd,
        isCurrent: existingYear.isCurrent,
        isClosed: existingYear.isClosed,
        terms: existingYear.terms.map((term) => ({
          id: term.id,
          termNumber: term.termNumber,
          startDate: dateOnly(term.startDate),
          endDate: dateOnly(term.endDate),
          isActive: term.isActive,
        })),
      };

      const updateYearDates = async () => {
        await transaction.academicYear.update({
          where: { id: academicYearId },
          data: {
            startDate: new Date(`${startDate}T00:00:00.000Z`),
            endDate: new Date(`${endDate}T00:00:00.000Z`),
          },
        });
      };

      // Expand the parent year first when it already contains all old terms.
      // Otherwise, the submitted terms must fit inside the old year first.
      if (yearContainsOldTerms) {
        await updateYearDates();
      }

      const currentRanges = new Map(
        existingYear.terms.map((term) => [
          term.id,
          {
            startDate: dateOnly(term.startDate),
            endDate: dateOnly(term.endDate),
          },
        ])
      );

      const pendingTerms = [...terms];
      const updateOrder: typeof terms = [];

      // Find a safe order so no individual update temporarily overlaps
      // another term while PostgreSQL validates the calendar.
      while (pendingTerms.length > 0) {
        const safeIndex = pendingTerms.findIndex((candidate) => {
          return [...currentRanges.entries()].every(([otherId, range]) => {
            if (otherId === candidate.id) {
              return true;
            }

            const overlaps =
              candidate.startDate <= range.endDate &&
              range.startDate <= candidate.endDate;

            return !overlaps;
          });
        });

        if (safeIndex === -1) {
          throw new AcademicCalendarUpdateError(
            'The requested term changes cannot be applied safely in one update. Save an intermediate set of non-overlapping term dates first.',
            400
          );
        }

        const [safeTerm] = pendingTerms.splice(safeIndex, 1);

        await transaction.academicTerm.update({
          where: { id: safeTerm.id },
          data: {
            startDate: new Date(`${safeTerm.startDate}T00:00:00.000Z`),
            endDate: new Date(`${safeTerm.endDate}T00:00:00.000Z`),
          },
        });

        currentRanges.set(safeTerm.id, {
          startDate: safeTerm.startDate,
          endDate: safeTerm.endDate,
        });

        updateOrder.push(safeTerm);
      }

      if (!yearContainsOldTerms) {
        await updateYearDates();
      }

      const updatedYear = await transaction.academicYear.findUnique({
        where: { id: academicYearId },
        include: {
          terms: {
            orderBy: { termNumber: 'asc' },
          },
        },
      });

      if (!updatedYear) {
        throw new AcademicCalendarUpdateError(
          'The academic year could not be retrieved after updating.',
          500
        );
      }

      await transaction.academicCalendarAudit.create({
        data: {
          actorId,
          action: 'UPDATE',
          entityType: 'AcademicYear',
          entityId: academicYearId,
          oldValues,
          newValues: {
            year: updatedYear.year,
            startDate,
            endDate,
            isCurrent: updatedYear.isCurrent,
            isClosed: updatedYear.isClosed,
            terms: updatedYear.terms.map((term) => ({
              id: term.id,
              termNumber: term.termNumber,
              startDate: dateOnly(term.startDate),
              endDate: dateOnly(term.endDate),
              isActive: term.isActive,
            })),
          },
        },
      });

      return updatedYear;
    });

    return NextResponse.json({
      message: 'Academic calendar dates were updated successfully.',
      academicYear: result,
    });
  } catch (error: unknown) {
    unstable_rethrow(error);

    if (error instanceof AcademicCalendarUpdateError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status }
      );
    }

    console.error('Academic calendar update failed:', error);

    return NextResponse.json(
      { error: 'Academic calendar update failed. Check the dates and try again.' },
      { status: 400 }
    );
  }
}
