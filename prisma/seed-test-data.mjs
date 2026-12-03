import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { PrismaClient, Prisma } from '../src/generated/prisma/index.js';
import { PrismaPg } from '@prisma/adapter-pg';

const DATABASE_URL = process.env.DATABASE_URL;
const ALLOW_TEST_DATA_SEED = process.env.ALLOW_TEST_DATA_SEED;
const CONFIRMED_DATABASE = process.env.TEST_DATA_SEED_DATABASE;

if (!DATABASE_URL) {
  throw new Error('DATABASE_URL is not configured. No data was changed.');
}
if (process.env.NODE_ENV === 'production') {
  throw new Error('Refusing to seed while NODE_ENV=production.');
}
if (ALLOW_TEST_DATA_SEED !== 'YES') {
  throw new Error('Set ALLOW_TEST_DATA_SEED=YES in this PowerShell session to explicitly allow test-data seeding.');
}

let databaseName;
let databaseHost;
try {
  const parsed = new URL(DATABASE_URL);
  databaseName = decodeURIComponent(parsed.pathname.replace(/^\/+/, ''));
  databaseHost = parsed.hostname;
} catch {
  throw new Error('DATABASE_URL is not a valid PostgreSQL connection URL.');
}
if (!databaseName || !CONFIRMED_DATABASE || CONFIRMED_DATABASE !== databaseName) {
  throw new Error(
    'Database confirmation failed. Set TEST_DATA_SEED_DATABASE to the database name parsed from DATABASE_URL. The script does not print or expose connection credentials.'
  );
}

const adapter = new PrismaPg({ connectionString: DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const TEST_ACCOUNTS = [
  { key: 'admin', email: 'test.admin@kiganda.local', role: 'admin', password: 'KigandaAdmin!2026' },
  { key: 'bursar', email: 'test.bursar@kiganda.local', role: 'bursar', password: 'KigandaBursar!2026' },
  { key: 'teacher1', email: 'test.teacher1@kiganda.local', role: 'teacher', password: 'KigandaTeacher1!2026' },
  { key: 'teacher2', email: 'test.teacher2@kiganda.local', role: 'teacher', password: 'KigandaTeacher2!2026' },
  { key: 'teacher3', email: 'test.teacher3@kiganda.local', role: 'teacher', password: 'KigandaTeacher3!2026' },
  { key: 'parent1', email: 'test.parent1@kiganda.local', role: 'parent', password: 'KigandaParent1!2026' },
  { key: 'parent2', email: 'test.parent2@kiganda.local', role: 'parent', password: 'KigandaParent2!2026' },
  { key: 'parent3', email: 'test.parent3@kiganda.local', role: 'parent', password: 'KigandaParent3!2026' },
  { key: 'parent4', email: 'test.parent4@kiganda.local', role: 'parent', password: 'KigandaParent4!2026' },
];

const CLASS_NAMES = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6'];
const STREAM = 'A';
const ASSESSMENT_NAME = 'Test Data - End of Term Assessment';
const GRADING_SCALE_NAME = 'Kiganda Test Grading Scale';
const DEFAULT_TEST_YEAR = 2026;
const DEFAULT_TEST_TERM = 'Term 1';

function isoDate(date) {
  return date.toISOString().slice(0, 10);
}

function utcDate(dateString, hour = '00') {
  return new Date(`${dateString}T${hour}:00:00.000Z`);
}

function addDays(date, days) {
  const result = new Date(date);
  result.setUTCDate(result.getUTCDate() + days);
  return result;
}

async function resolveAcademicPeriod(tx) {
  const years = await tx.academicYear.findMany({
    include: { terms: { orderBy: { termNumber: 'asc' } } },
  });

  if (years.length === 0) {
    const today = isoDate(new Date());
    return {
      academicYear: DEFAULT_TEST_YEAR,
      term: DEFAULT_TEST_TERM,
      termNumber: 1,
      attendanceDate: today,
      calendarConfigured: false,
    };
  }

  const currentYears = years.filter((year) => year.isCurrent);
  if (currentYears.length !== 1 || currentYears[0].isClosed) {
    throw new Error(
      'Academic calendar records exist, but there is not exactly one open current academic year. Configure the calendar in the admin interface before seeding academic or fee records.'
    );
  }

  const currentYear = currentYears[0];
  const activeTerms = currentYear.terms.filter((term) => term.isActive);
  if (activeTerms.length !== 1) {
    throw new Error(
      'The current academic year does not have exactly one active term. Configure the calendar in the admin interface before seeding.'
    );
  }

  const activeTerm = activeTerms[0];
  const start = isoDate(activeTerm.startDate);
  const end = isoDate(activeTerm.endDate);
  const today = isoDate(new Date());

  let attendanceDate = today;
  if (today < start || today > end) {
    const startDate = utcDate(start);
    const endDate = utcDate(end);
    const midpoint = new Date((startDate.getTime() + endDate.getTime()) / 2);
    attendanceDate = isoDate(midpoint);
  }

  return {
    academicYear: currentYear.year,
    term: `Term ${activeTerm.termNumber}`,
    termNumber: activeTerm.termNumber,
    attendanceDate,
    calendarConfigured: true,
  };
}

async function getOrCreateUser(tx, account) {
  const existing = await tx.user.findUnique({ where: { email: account.email } });
  if (existing) {
    if (existing.role !== account.role) {
      throw new Error(
        `Account ${account.email} already exists with a different role. It was not changed.`
      );
    }
    return { ...existing, newlyCreated: false };
  }

  const password = await bcrypt.hash(account.password, 12);
  const created = await tx.user.create({
    data: {
      email: account.email,
      password,
      role: account.role,
    },
  });
  return { ...created, newlyCreated: true };
}

async function getOrCreateStudent(tx, student) {
  const existing = await tx.student.findFirst({
    where: {
      firstName: student.firstName,
      lastName: student.lastName,
      class: student.class,
      stream: STREAM,
      guardianId: student.guardianId,
    },
  });

  if (existing) return { ...existing, newlyCreated: false };

  const created = await tx.student.create({
    data: {
      firstName: student.firstName,
      lastName: student.lastName,
      class: student.class,
      stream: STREAM,
      guardianId: student.guardianId,
      isArchived: false,
    },
  });
  return { ...created, newlyCreated: true };
}

async function getOrCreateGradingScale(tx) {
  const bands = [
    { grade: 'E', minimumPercent: '0.00', maximumPercent: '49.00', remark: 'Needs significant improvement' },
    { grade: 'D', minimumPercent: '50.00', maximumPercent: '59.00', remark: 'Below expectations' },
    { grade: 'C', minimumPercent: '60.00', maximumPercent: '69.00', remark: 'Satisfactory' },
    { grade: 'B', minimumPercent: '70.00', maximumPercent: '79.00', remark: 'Very good' },
    { grade: 'A', minimumPercent: '80.00', maximumPercent: '100.00', remark: 'Excellent' },
  ];

  const existing = await tx.gradingScale.findUnique({
    where: { name: GRADING_SCALE_NAME },
    include: { gradeBands: true },
  });

  if (existing) {
    const normalized = [...existing.gradeBands]
      .sort((a, b) => Number(a.minimumPercent) - Number(b.minimumPercent))
      .map((band) => [
        band.grade,
        band.minimumPercent.toFixed(2),
        band.maximumPercent.toFixed(2),
      ].join('|'));
    const expected = bands.map((band) =>
      [band.grade, band.minimumPercent, band.maximumPercent].join('|')
    );
    if (JSON.stringify(normalized) !== JSON.stringify(expected)) {
      throw new Error(
        `The existing "${GRADING_SCALE_NAME}" scale differs from the expected test scale. It was not modified.`
      );
    }
    return { ...existing, newlyCreated: false };
  }

  const created = await tx.gradingScale.create({
    data: {
      name: GRADING_SCALE_NAME,
      description: 'Fictional grading scale created by the Kiganda test-data seeder.',
      gradeBands: {
        create: bands.map((band) => ({
          grade: band.grade,
          minimumPercent: new Prisma.Decimal(band.minimumPercent),
          maximumPercent: new Prisma.Decimal(band.maximumPercent),
          remark: band.remark,
        })),
      },
    },
    include: { gradeBands: true },
  });
  return { ...created, newlyCreated: true };
}

async function getOrCreateAssignment(tx, teacherId, className, subject) {
  const existing = await tx.teacherAssignment.findUnique({
    where: {
      teacherId_class_stream_subject: {
        teacherId,
        class: className,
        stream: STREAM,
        subject,
      },
    },
  });
  if (existing) return { ...existing, newlyCreated: false };

  const created = await tx.teacherAssignment.create({
    data: { teacherId, class: className, stream: STREAM, subject },
  });
  return { ...created, newlyCreated: true };
}

async function getOrCreateAssessment(tx, assignmentId, gradingScaleId, period) {
  const existing = await tx.assessment.findUnique({
    where: {
      assignmentId_name_term_academicYear: {
        assignmentId,
        name: ASSESSMENT_NAME,
        term: period.term,
        academicYear: period.academicYear,
      },
    },
  });
  if (existing) {
    if (existing.maxScore !== 100 || existing.gradingScaleId !== gradingScaleId) {
      throw new Error(
        `Existing test assessment for assignment ${assignmentId} has different settings. It was not modified.`
      );
    }
    return { ...existing, newlyCreated: false };
  }

  const created = await tx.assessment.create({
    data: {
      assignmentId,
      gradingScaleId,
      name: ASSESSMENT_NAME,
      term: period.term,
      academicYear: period.academicYear,
      maxScore: 100,
    },
  });
  return { ...created, newlyCreated: true };
}

async function getOrCreateFeeAssessment(tx, className, period, amountDue) {
  const existing = await tx.feeAssessment.findUnique({
    where: {
      class_term_academicYear: {
        class: className,
        term: period.term,
        academicYear: period.academicYear,
      },
    },
  });
  if (existing) return { ...existing, newlyCreated: false };

  const created = await tx.feeAssessment.create({
    data: {
      class: className,
      term: period.term,
      academicYear: period.academicYear,
      amountDue: new Prisma.Decimal(amountDue),
    },
  });
  return { ...created, newlyCreated: true };
}

async function createPaymentIfMissing(tx, studentId, assessmentId, receiptNumber, amount, date) {
  const existing = await tx.feePayment.findUnique({ where: { receiptNumber } });
  const decimalAmount = new Prisma.Decimal(amount);
  const paymentDate = utcDate(date, '12');

  if (existing) {
    const identical =
      existing.studentId === studentId &&
      existing.assessmentId === assessmentId &&
      existing.amount.equals(decimalAmount) &&
      existing.date.getTime() === paymentDate.getTime();
    if (!identical) {
      throw new Error(
        `Receipt ${receiptNumber} already exists with different details. It was not changed.`
      );
    }
    return false;
  }

  await tx.feePayment.create({
    data: {
      studentId,
      assessmentId,
      amount: decimalAmount,
      receiptNumber,
      date: paymentDate,
    },
  });
  return true;
}

async function createMarkIfMissing(tx, studentId, assessment, score) {
  const existing = await tx.mark.findFirst({
    where: { studentId, assessmentId: assessment.id },
  });
  if (existing) return false;

  const percentage = new Prisma.Decimal(score).mul(100).div(assessment.maxScore);
  const bands = await tx.gradeBand.findMany({
    where: { gradingScaleId: assessment.gradingScaleId },
    orderBy: { minimumPercent: 'asc' },
  });
  const band = bands.find(
    (item) =>
      percentage.gte(item.minimumPercent) &&
      percentage.lte(item.maximumPercent)
  );
  if (!band) {
    throw new Error(`No grading band covers score ${score} for assessment ${assessment.id}.`);
  }

  await tx.mark.create({
    data: {
      studentId,
      assessmentId: assessment.id,
      subject: assessment.subject,
      term: assessment.term,
      academicYear: assessment.academicYear,
      score,
      grade: band.grade,
    },
  });
  return true;
}

async function createAttendanceIfMissing(tx, studentId, recordedById, date, status) {
  const selectedDate = utcDate(date);
  const existing = await tx.attendance.findFirst({
    where: { studentId, date: selectedDate },
  });
  if (existing) return false;

  await tx.attendance.create({
    data: {
      studentId,
      date: selectedDate,
      status,
      recordedById,
    },
  });
  return true;
}

async function main() {
  console.log(`Preparing additive test data for database "${databaseName}" on host "${databaseHost}".`);
  console.log('Existing records will be reused or preserved; no existing passwords or records will be overwritten.');

  const result = await prisma.$transaction(async (tx) => {
    const period = await resolveAcademicPeriod(tx);

    const users = {};
    const createdAccounts = [];
    for (const account of TEST_ACCOUNTS) {
      const user = await getOrCreateUser(tx, account);
      users[account.key] = user;
      if (user.newlyCreated) createdAccounts.push(account.key);
    }

    const parentKeys = ['parent1', 'parent2', 'parent3', 'parent4'];
    const studentNames = [
      ['Amina', 'Nabirye'], ['Brian', 'Ssemanda'],
      ['Caleb', 'Mugisha'], ['Diana', 'Nansubuga'],
      ['Ethan', 'Kato'], ['Faith', 'Namukasa'],
      ['Grace', 'Nakiwala'], ['Henry', 'Tumusiime'],
      ['Irene', 'Akello'], ['Joel', 'Muwanga'],
      ['Kevin', 'Ssewanyana'], ['Lydia', 'Nabukenya'],
    ];

    const students = [];
    const createdStudents = [];
    for (let classIndex = 0; classIndex < CLASS_NAMES.length; classIndex += 1) {
      for (let withinClass = 0; withinClass < 2; withinClass += 1) {
        const index = classIndex * 2 + withinClass;
        const parentKey = parentKeys[Math.min(Math.floor(index / 4), 2)];
        const student = await getOrCreateStudent(tx, {
          firstName: studentNames[index][0],
          lastName: studentNames[index][1],
          class: CLASS_NAMES[classIndex],
          guardianId: users[parentKey].id,
        });
        students.push(student);
        if (student.newlyCreated) createdStudents.push(student.id);
      }
    }

    const gradingScale = await getOrCreateGradingScale(tx);
    const subjects = ['Mathematics', 'English Language', 'Biology'];
    const teachers = ['teacher1', 'teacher2', 'teacher3'];
    const assignments = [];
    const assessments = [];
    const createdAssignments = [];
    const createdAssessments = [];

    for (let i = 0; i < CLASS_NAMES.length; i += 1) {
      const teacherKey = teachers[i % teachers.length];
      const assignment = await getOrCreateAssignment(
        tx,
        users[teacherKey].id,
        CLASS_NAMES[i],
        subjects[i % subjects.length]
      );
      assignments.push(assignment);
      if (assignment.newlyCreated) createdAssignments.push(assignment.id);

      const assessment = await getOrCreateAssessment(
        tx,
        assignment.id,
        gradingScale.id,
        period
      );
      assessments.push(assessment);
      if (assessment.newlyCreated) createdAssessments.push(assessment.id);
    }

    let marksCreated = 0;
    for (let i = 0; i < CLASS_NAMES.length; i += 1) {
      const classStudents = students.filter((student) => student.class === CLASS_NAMES[i]);
      for (let j = 0; j < classStudents.length; j += 1) {
        const created = await createMarkIfMissing(
          tx,
          classStudents[j].id,
          {
            ...assessments[i],
            subject: assignments[i].subject,
          },
          j === 0 ? 92 : 76
        );
        if (created) marksCreated += 1;
      }
    }

    const feeAssessments = [];
    const createdFeeAssessments = [];
    for (let i = 0; i < CLASS_NAMES.length; i += 1) {
      const amountDue = String(500000 + i * 25000);
      const assessment = await getOrCreateFeeAssessment(
        tx,
        CLASS_NAMES[i],
        period,
        amountDue
      );
      feeAssessments.push(assessment);
      if (assessment.newlyCreated) createdFeeAssessments.push(assessment.id);
    }

    let paymentsCreated = 0;
    for (let i = 0; i < CLASS_NAMES.length; i += 1) {
      const classStudents = students.filter((student) => student.class === CLASS_NAMES[i]);
      const amountDue = new Prisma.Decimal(feeAssessments[i].amountDue);
      const first = classStudents[0];
      const second = classStudents[1];

      if (await createPaymentIfMissing(
        tx,
        first.id,
        feeAssessments[i].id,
        `KGT-TEST-${period.academicYear}-${period.termNumber}-${first.id}-01`,
        '100000.00',
        period.attendanceDate
      )) paymentsCreated += 1;

      if (await createPaymentIfMissing(
        tx,
        first.id,
        feeAssessments[i].id,
        `KGT-TEST-${period.academicYear}-${period.termNumber}-${first.id}-02`,
        '50000.00',
        period.attendanceDate
      )) paymentsCreated += 1;

      if (await createPaymentIfMissing(
        tx,
        second.id,
        feeAssessments[i].id,
        `KGT-TEST-${period.academicYear}-${period.termNumber}-${second.id}-FULL`,
        amountDue.toFixed(2),
        period.attendanceDate
      )) paymentsCreated += 1;
    }

    const attendanceStatuses = ['Present', 'Absent', 'Late', 'Excused'];
    let attendanceCreated = 0;
    for (let i = 0; i < students.length; i += 1) {
      const teacherKey = teachers[Math.floor(i / 2) % teachers.length];
      const created = await createAttendanceIfMissing(
        tx,
        students[i].id,
        users[teacherKey].id,
        period.attendanceDate,
        attendanceStatuses[i % attendanceStatuses.length]
      );
      if (created) attendanceCreated += 1;
    }

    return {
      period,
      createdAccounts,
      createdStudents,
      createdAssignments,
      createdAssessments,
      createdFeeAssessments,
      marksCreated,
      paymentsCreated,
      attendanceCreated,
      totalStudents: students.length,
      totalAssignments: assignments.length,
      totalAssessments: assessments.length,
    };
  }, { maxWait: 10000, timeout: 60000 });

  console.log('\nTEST DATA SEED COMPLETED');
  console.log(JSON.stringify(result, null, 2));
  console.log('\nTEST LOGIN ACCOUNTS');
  for (const account of TEST_ACCOUNTS) {
    console.log(`${account.role.padEnd(7)} ${account.email}  password: ${account.password}`);
  }
  console.log('\nParent accounts are seeded directly for portal testing. To test public registration, register an additional parent through the normal registration page.');
  console.log('No academic years, terms, or official calendar dates were created or modified.');
}

main()
  .catch((error) => {
    console.error('\nTEST DATA SEED FAILED. The transaction was rolled back where applicable.');
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

