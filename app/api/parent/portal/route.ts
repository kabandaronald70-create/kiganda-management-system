import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import { connection, NextResponse } from 'next/server';

function toCents(value: { toFixed: (digits: number) => string }): bigint {
  return BigInt(value.toFixed(2).replace('.', ''));
}

function formatCents(value: bigint): string {
  const negative = value < BigInt(0);
  const absolute = negative ? -value : value;
  const whole = absolute / BigInt(100);
  const fraction = (absolute % BigInt(100)).toString().padStart(2, '0');

  return `${negative ? '-' : ''}${whole}.${fraction}`;
}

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

    if (
      String(session.user.role ?? '').trim().toLowerCase() !== 'parent'
    ) {
      return NextResponse.json(
        { error: 'Only parent accounts can access this portal.' },
        { status: 403 }
      );
    }

    const parentId = Number(session.user.id);

    if (!Number.isSafeInteger(parentId) || parentId <= 0) {
      return NextResponse.json(
        { error: 'Invalid parent account.' },
        { status: 401 }
      );
    }

    const children = await prisma.student.findMany({
      where: {
        guardianId: parentId,
      },
      orderBy: [
        { isArchived: 'asc' },
        { firstName: 'asc' },
        { lastName: 'asc' },
      ],
      select: {
        id: true,
        firstName: true,
        lastName: true,
        class: true,
        stream: true,
        isArchived: true,
        marks: {
          orderBy: [
            { academicYear: 'desc' },
            { term: 'asc' },
            { subject: 'asc' },
          ],
          select: {
            id: true,
            subject: true,
            term: true,
            academicYear: true,
            score: true,
            grade: true,
            assessment: {
              select: {
                name: true,
                maxScore: true,
                assignment: {
                  select: {
                    subject: true,
                  },
                },
              },
            },
          },
        },
        fees: {
          orderBy: {
            date: 'desc',
          },
          select: {
            id: true,
            amount: true,
            date: true,
            receiptNumber: true,
            assessmentId: true,
            assessment: {
              select: {
                class: true,
                term: true,
                academicYear: true,
                amountDue: true,
              },
            },
          },
        },
      },
    });

    const feeAssessments = children.length
      ? await prisma.feeAssessment.findMany({
          where: {
            class: {
              in: [...new Set(children.map((child) => child.class))],
            },
          },
          orderBy: [
            { academicYear: 'desc' },
            { term: 'asc' },
          ],
          select: {
            id: true,
            class: true,
            term: true,
            academicYear: true,
            amountDue: true,
          },
        })
      : [];
    const result = children.map((child) => {
      const feeGroups = new Map<
        number,
        {
          assessmentId: number;
          class: string;
          term: string;
          academicYear: number;
          amountDueCents: bigint;
          amountPaidCents: bigint;
          payments: Array<{
            id: number;
            amount: string;
            date: string;
            receiptNumber: string;
          }>;
        }
      >();

      // Include fee assessments even when no payment has been made.
      for (const assessment of feeAssessments) {
        if (assessment.class !== child.class) continue;

        feeGroups.set(assessment.id, {
          assessmentId: assessment.id,
          class: assessment.class,
          term: assessment.term,
          academicYear: assessment.academicYear,
          amountDueCents: toCents(assessment.amountDue),
          amountPaidCents: BigInt(0),
          payments: [],
        });
      }
      for (const payment of child.fees) {
        const assessmentId = payment.assessmentId;
        const existing = feeGroups.get(assessmentId);

        const group = existing ?? {
          assessmentId,
          class: payment.assessment.class,
          term: payment.assessment.term,
          academicYear: payment.assessment.academicYear,
          amountDueCents: toCents(payment.assessment.amountDue),
          amountPaidCents: BigInt(0),
          payments: [],
        };

        const amountCents = toCents(payment.amount);
        group.amountPaidCents += amountCents;
        group.payments.push({
          id: payment.id,
          amount: formatCents(amountCents),
          date: payment.date.toISOString(),
          receiptNumber: payment.receiptNumber,
        });

        feeGroups.set(assessmentId, group);
      }

      const fees = Array.from(feeGroups.values()).map((group) => ({
        assessmentId: group.assessmentId,
        class: group.class,
        term: group.term,
        academicYear: group.academicYear,
        amountDue: formatCents(group.amountDueCents),
        amountPaid: formatCents(group.amountPaidCents),
        outstandingBalance: formatCents(
          group.amountDueCents - group.amountPaidCents
        ),
        payments: group.payments,
      }));

      const totalDueCents = fees.reduce(
        (total, fee) =>
          total + BigInt(fee.amountDue.replace('.', '')),
        BigInt(0)
      );

      const totalPaidCents = fees.reduce(
        (total, fee) =>
          total + BigInt(fee.amountPaid.replace('.', '')),
        BigInt(0)
      );

      return {
        id: child.id,
        firstName: child.firstName,
        lastName: child.lastName,
        class: child.class,
        stream: child.stream,
        isArchived: child.isArchived,
        marks: child.marks.map((mark) => ({
          id: mark.id,
          subject: mark.assessment?.assignment.subject ?? mark.subject,
          assessmentName: mark.assessment?.name ?? 'Historical record',
          maxScore: mark.assessment?.maxScore ?? null,
          term: mark.term,
          academicYear: mark.academicYear,
          score: mark.score,
          grade: mark.grade,
        })),
        fees,
        feeSummary: {
          totalDue: formatCents(totalDueCents),
          totalPaid: formatCents(totalPaidCents),
          outstandingBalance: formatCents(
            totalDueCents - totalPaidCents
          ),
        },
      };
    });

    return NextResponse.json(
      { children: result },
      {
        headers: {
          'Cache-Control': 'private, no-store, max-age=0',
        },
      }
    );
  } catch (error: unknown) {
    console.error('Parent portal retrieval failed:', error);

    return NextResponse.json(
      { error: 'Unable to retrieve parent portal information.' },
      { status: 500 }
    );
  }
}



