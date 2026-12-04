import type { Prisma } from '@/src/generated/prisma/client';

const ACADEMIC_CALENDAR_LOCK_ID = 741852963;

export class AcademicCalendarWriteError extends Error {
  readonly status = 409;
  readonly code = 'ACADEMIC_PERIOD_NOT_ACTIVE';

  constructor(message: string) {
    super(message);
    this.name = 'AcademicCalendarWriteError';
  }
}

async function getActiveAcademicPeriod(
  transaction: Prisma.TransactionClient
) {
  // Must run inside the same transaction that writes the academic record.
  await transaction.$queryRaw`
    SELECT pg_advisory_xact_lock(${ACADEMIC_CALENDAR_LOCK_ID})::text
  `;

  const configuredYearCount = await transaction.academicYear.count();

  // Preserve existing behaviour until the first academic year is configured.
  if (configuredYearCount === 0) {
    return null;
  }

  const currentYears = await transaction.academicYear.findMany({
    where: { isCurrent: true },
    include: {
      terms: {
        where: { isActive: true },
      },
    },
  });

  if (
    currentYears.length !== 1 ||
    currentYears[0].isClosed ||
    currentYears[0].terms.length !== 1
  ) {
    throw new AcademicCalendarWriteError(
      'The academic calendar is configured, but it does not have one valid active academic year and term. Ask an administrator to activate the correct period.'
    );
  }

  return {
    year: currentYears[0].year,
    termNumber: currentYears[0].terms[0].termNumber,
    startDate: currentYears[0].terms[0].startDate,
    endDate: currentYears[0].terms[0].endDate,
  };
}

export async function assertActiveAcademicPeriod(
  transaction: Prisma.TransactionClient,
  academicYear: number,
  term: string
): Promise<void> {
  const activePeriod = await getActiveAcademicPeriod(transaction);

  if (!activePeriod) {
    return;
  }

  const expectedTerm = `Term ${activePeriod.termNumber}`;

  if (academicYear !== activePeriod.year || term !== expectedTerm) {
    throw new AcademicCalendarWriteError(
      `Academic records can only be created or changed in the active period (${expectedTerm}, ${activePeriod.year}).`
    );
  }
}

export async function assertActiveAttendanceDate(
  transaction: Prisma.TransactionClient,
  attendanceDate: Date
): Promise<void> {
  const activePeriod = await getActiveAcademicPeriod(transaction);

  if (!activePeriod) {
    return;
  }

  if (Number.isNaN(attendanceDate.getTime())) {
    throw new AcademicCalendarWriteError(
      'A valid attendance date is required.'
    );
  }

  const selectedDate = attendanceDate.toISOString().slice(0, 10);
  const startDate = activePeriod.startDate.toISOString().slice(0, 10);
  const endDate = activePeriod.endDate.toISOString().slice(0, 10);

  if (selectedDate < startDate || selectedDate > endDate) {
    throw new AcademicCalendarWriteError(
      `Attendance can only be recorded or changed between ${startDate} and ${endDate}, the active term dates.`
    );
  }
}
