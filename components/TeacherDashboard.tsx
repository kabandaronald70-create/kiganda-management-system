'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAcademicPeriod } from '@/components/AcademicPeriodProvider';

interface TeacherAssignment {
  id: number;
  class: string;
  stream: string;
  subject: string;
  activeStudentCount: number;
  assessmentCount: number;
}

interface TeacherDashboardProps {
  assignments: TeacherAssignment[];
}

export default function TeacherDashboard({
  assignments,
}: TeacherDashboardProps) {
  const {
    calendar,
    loading: calendarLoading,
    error: calendarError,
    selectedAcademicYear,
    selectedTerm,
  } = useAcademicPeriod();

  const [assessmentCounts, setAssessmentCounts] = useState<
    Record<number, number>
  >({});
  const [assessmentLoading, setAssessmentLoading] = useState(true);
  const [assessmentError, setAssessmentError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function loadAssessmentCounts() {
      await Promise.resolve();

      if (calendarLoading) return;

      if (calendarError) {
        setAssessmentError('Academic calendar information is unavailable.');
        setAssessmentLoading(false);
        return;
      }

      if (calendar?.configured && selectedAcademicYear === null) {
        setAssessmentError('Select an academic year to view assessment counts.');
        setAssessmentLoading(false);
        return;
      }

      setAssessmentLoading(true);
      setAssessmentError('');

      try {
        const params = new URLSearchParams();

        if (calendar?.configured && selectedAcademicYear !== null) {
          params.set('academicYear', String(selectedAcademicYear));
        }

        if (calendar?.configured && selectedTerm) {
          params.set('term', selectedTerm);
        }

        const response = await fetch(
          `/api/teacher/assessments?${params.toString()}`,
          { cache: 'no-store' }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.error || 'Failed to load assessment counts.'
          );
        }

        const counts: Record<number, number> = {};

        for (const assessment of data.assessments ?? []) {
          const assignmentId = assessment.assignment?.id;

          if (typeof assignmentId === 'number') {
            counts[assignmentId] = (counts[assignmentId] ?? 0) + 1;
          }
        }

        if (!cancelled) {
          setAssessmentCounts(counts);
        }
      } catch (error) {
        if (!cancelled) {
          setAssessmentError(
            error instanceof Error
              ? error.message
              : 'Failed to load assessment counts.'
          );
        }
      } finally {
        if (!cancelled) {
          setAssessmentLoading(false);
        }
      }
    }

    void loadAssessmentCounts();

    return () => {
      cancelled = true;
    };
  }, [
    calendar,
    calendarLoading,
    calendarError,
    selectedAcademicYear,
    selectedTerm,
  ]);

  const studentsByClass = new Map(
    assignments.map((assignment) => [
      `${assignment.class}-${assignment.stream}`,
      assignment.activeStudentCount,
    ]),
  );

  const totalStudents = Array.from(studentsByClass.values()).reduce(
    (total, count) => total + count,
    0,
  );

  const totalSubjects = new Set(
    assignments.map((assignment) => assignment.subject.toLowerCase()),
  ).size;

  const totalClasses = new Set(
    assignments.map(
      (assignment) => `${assignment.class}-${assignment.stream}`,
    ),
  ).size;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Teacher Dashboard
          </h1>
          <p className="mt-2 text-slate-500">
            View your assigned classes, subjects and student totals.
          </p>
        </div>

        <Link
          href="/dashboard/my-students"
          className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          View My Students
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-lg border-l-4 border-blue-500 bg-white p-6 shadow">
          <h2 className="font-semibold text-gray-500">Assigned Classes</h2>
          <p className="mt-2 text-3xl font-bold text-slate-800">
            {totalClasses}
          </p>
        </div>

        <div className="rounded-lg border-l-4 border-emerald-500 bg-white p-6 shadow">
          <h2 className="font-semibold text-gray-500">Assigned Subjects</h2>
          <p className="mt-2 text-3xl font-bold text-slate-800">
            {totalSubjects}
          </p>
        </div>

        <div className="rounded-lg border-l-4 border-amber-500 bg-white p-6 shadow">
          <h2 className="font-semibold text-gray-500">Active Students</h2>
          <p className="mt-2 text-3xl font-bold text-slate-800">
            {totalStudents}
          </p>
        </div>
      </div>

      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            My Teaching Assignments
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            These are the classes and subjects assigned to your account.
          </p>
        </div>

        {assessmentError && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {assessmentError}
          </div>
        )}

        {assignments.length === 0 ? (
          <div className="rounded-lg border border-gray-200 bg-white p-8 text-center">
            <h3 className="font-semibold text-slate-800">
              No teaching assignments yet
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Your assignments will appear here after an administrator
              assigns you a class and subject.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
            <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 font-semibold text-gray-900">
                    Class
                  </th>
                  <th className="px-6 py-3 font-semibold text-gray-900">
                    Stream
                  </th>
                  <th className="px-6 py-3 font-semibold text-gray-900">
                    Subject
                  </th>
                  <th className="px-6 py-3 font-semibold text-gray-900">
                    Active Students
                  </th>
                  <th className="px-6 py-3 font-semibold text-gray-900">
                    Assessments
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {assignments.map((assignment) => (
                  <tr key={assignment.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-slate-800">
                      {assignment.class}
                    </td>
                    <td className="px-6 py-4 text-gray-700">
                      {assignment.stream}
                    </td>
                    <td className="px-6 py-4 text-gray-700">
                      {assignment.subject}
                    </td>
                    <td className="px-6 py-4 text-gray-700">
                      {assignment.activeStudentCount}
                    </td>
                    <td className="px-6 py-4 text-gray-700">
                      {assessmentLoading
                        ? '...'
                        : assessmentCounts[assignment.id] ?? 0}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}




