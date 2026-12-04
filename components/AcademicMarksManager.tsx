'use client';

import { useCallback, useEffect, useState } from 'react';
import { useAcademicPeriod } from '@/components/AcademicPeriodProvider';

interface GradeBand {
  grade: string;
  minimumPercent: string;
  maximumPercent: string;
  remark: string;
}

interface Assessment {
  id: number;
  name: string;
  term: string;
  academicYear: number;
  maxScore: number;
  assignment: {
    class: string;
    stream: string;
    subject: string;
  };
  gradingScale: {
    id: number;
    name: string;
    gradeBands: GradeBand[];
  };
}

interface StudentMark {
  id: number;
  score: number;
  grade: string;
  percentage: string | null;
  remark: string | null;
}

interface Student {
  id: number;
  firstName: string;
  lastName: string;
  class: string;
  stream: string;
  mark: StudentMark | null;
}

interface MarksResponse {
  assessment: Assessment;
  students: Student[];
  total: number;
  marksEntered: number;
}

interface SaveResponse {
  message?: string;
  error?: string;
  mark?: {
    id: number;
    score: number;
    grade: string;
    percentage: string;
    remark: string;
  };
}

interface AcademicMarksManagerProps {
  assessmentId: number;
  role: 'admin' | 'teacher';
}

export default function AcademicMarksManager({
  assessmentId,
  role,
}: AcademicMarksManagerProps) {
  const [data, setData] = useState<MarksResponse | null>(null);
  const [scores, setScores] = useState<Record<number, string>>({});
  const [loading, setLoading] = useState(true);
  const [savingStudent, setSavingStudent] = useState<number | null>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const {
    calendar,
    loading: calendarLoading,
    error: calendarError,
  } = useAcademicPeriod();

  const loadMarks = useCallback(async () => {
    try {
      const response = await fetch(
        `/api/teacher/marks?assessmentId=${assessmentId}`,
        { cache: 'no-store' }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to load student marks.');
      }

      const marksData = result as MarksResponse;

      setData(marksData);

      const initialScores: Record<number, string> = {};

      for (const student of marksData.students) {
        initialScores[student.id] =
          student.mark === null ? '' : String(student.mark.score);
      }

      setScores(initialScores);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to load student marks.'
      );
    } finally {
      setLoading(false);
    }
  }, [assessmentId]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadMarks();
    }, 0);

    return () => {
      window.clearTimeout(timer);
    };
  }, [loadMarks]);

  function calculatePreview(scoreText: string) {
    if (!data || scoreText.trim() === '') {
      return null;
    }

    const score = Number(scoreText);

    if (
      !Number.isSafeInteger(score) ||
      score < 0 ||
      score > data.assessment.maxScore
    ) {
      return null;
    }

    const percentage = (score / data.assessment.maxScore) * 100;

    const band = data.assessment.gradingScale.gradeBands.find(
      (item) =>
        percentage >= Number(item.minimumPercent) &&
        percentage <= Number(item.maximumPercent)
    );

    if (!band) {
      return null;
    }

    return {
      percentage: percentage.toFixed(2),
      grade: band.grade,
      remark: band.remark,
    };
  }

  async function saveStudentMark(student: Student) {
    if (!data || role !== 'teacher') return;

    if (calendarLoading || calendarError) {
      setError('Unable to verify the academic calendar. Please refresh and try again.');
      return;
    }

    if (
      calendar?.configured &&
      (
        !calendar.currentAcademicYear ||
        !calendar.activeTerm ||
        data.assessment.academicYear !== calendar.currentAcademicYear.year ||
        data.assessment.term !== calendar.activeTerm.name
      )
    ) {
      setError('This assessment belongs to a historical or inactive academic period. Marks are view-only.');
      return;
    }

    const scoreText = scores[student.id] ?? '';

    if (scoreText.trim() === '') {
      setError(`Enter a score for ${student.firstName} ${student.lastName}.`);
      return;
    }

    const score = Number(scoreText);

    if (
      !Number.isSafeInteger(score) ||
      score < 0 ||
      score > data.assessment.maxScore ||
      score > 100
    ) {
      setError(
        `Enter a whole-number score between 0 and ${data.assessment.maxScore}.`
      );
      return;
    }

    const preview = calculatePreview(scoreText);

    if (!preview) {
      setError(
        'The grading scale does not cover this score. Contact the administrator.'
      );
      return;
    }

    setSavingStudent(student.id);
    setError('');
    setSuccess('');

    try {
      const response = await fetch('/api/teacher/marks', {
        method: student.mark ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          assessmentId,
          studentId: student.id,
          score,
        }),
      });

      const result = (await response.json()) as SaveResponse;

      if (!response.ok) {
        throw new Error(result.error || 'Failed to save the mark.');
      }

      setSuccess(
        `${student.firstName} ${student.lastName}: ${result.message || 'Mark saved successfully.'}`
      );

      await loadMarks();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to save the mark.'
      );
    } finally {
      setSavingStudent(null);
    }
  }

  if (loading || calendarLoading) {
    return (
      <div className="rounded-xl border bg-white p-10 text-center text-gray-500">
        Loading students and assessment details...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-700">
        {error || 'Assessment information could not be loaded.'}
        <button
          type="button"
          onClick={() => {
            setLoading(true);
            setError('');
            void loadMarks();
          }}
          className="ml-3 font-semibold underline"
        >
          Retry
        </button>
      </div>
    );
  }

  const { assessment, students, marksEntered, total } = data;

  const isAssessmentEditable =
    role === 'teacher' &&
    !calendarLoading &&
    !calendarError &&
    (
      !calendar?.configured ||
      Boolean(
        calendar.currentAcademicYear &&
        calendar.activeTerm &&
        assessment.academicYear === calendar.currentAcademicYear.year &&
        assessment.term === calendar.activeTerm.name
      )
    );

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              {assessment.name}
            </h2>

            <p className="mt-2 text-sm text-gray-600">
              {assessment.assignment.class} - {assessment.assignment.stream}
              {' | '}
              {assessment.assignment.subject}
            </p>

            <p className="mt-1 text-sm text-gray-600">
              {assessment.term}, {assessment.academicYear}
            </p>
          </div>

          <div className="rounded-lg bg-blue-50 px-5 py-3 text-right">
            <p className="text-sm text-blue-700">Maximum score</p>
            <p className="text-2xl font-bold text-blue-900">
              {assessment.maxScore}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg bg-gray-50 p-4">
            <p className="text-sm text-gray-500">Students</p>
            <p className="mt-1 text-2xl font-bold text-slate-800">
              {total}
            </p>
          </div>

          <div className="rounded-lg bg-emerald-50 p-4">
            <p className="text-sm text-emerald-700">Marks entered</p>
            <p className="mt-1 text-2xl font-bold text-emerald-800">
              {marksEntered}
            </p>
          </div>

          <div className="rounded-lg bg-amber-50 p-4">
            <p className="text-sm text-amber-700">Remaining</p>
            <p className="mt-1 text-2xl font-bold text-amber-800">
              {total - marksEntered}
            </p>
          </div>
        </div>

        <p className="mt-4 text-sm text-gray-500">
          Grading scale: {assessment.gradingScale.name}
        </p>
      </section>

      {role === 'teacher' && calendarError && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          The academic calendar could not be verified. Mark editing is disabled.
          {' '}{calendarError}
        </div>
      )}

      {role === 'teacher' && !calendarError && !isAssessmentEditable && (
        <div
          role="status"
          className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
        >
          This assessment belongs to a historical or inactive academic period.
          Student marks can be viewed, but cannot be created or changed.
        </div>
      )}

      {role === 'admin' && (
        <div
          role="status"
          className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800"
        >
          View-only access. Only teachers can create or update student marks.
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {success && (
        <div
          role="status"
          className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
        >
          {success}
        </div>
      )}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4">
          <div>
            <h3 className="text-lg font-bold text-slate-800">
              Student Marks
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              {role === 'teacher'
                ? `Enter a score from 0 to ${assessment.maxScore}.`
                : 'Review recorded scores and calculated results.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setLoading(true);
              setError('');
              void loadMarks();
            }}
            disabled={loading || savingStudent !== null}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-gray-50 disabled:opacity-50"
          >
            Refresh
          </button>
        </div>

        {students.length === 0 ? (
          <div className="p-10 text-center text-gray-500">
            No active students were found in this class and stream.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 font-semibold text-gray-700">
                    Student
                  </th>
                  <th className="px-4 py-3 font-semibold text-gray-700">
                    Score / {assessment.maxScore}
                  </th>
                  <th className="px-4 py-3 font-semibold text-gray-700">
                    Percentage
                  </th>
                  <th className="px-4 py-3 font-semibold text-gray-700">
                    Grade
                  </th>
                  <th className="px-4 py-3 font-semibold text-gray-700">
                    Remark
                  </th>
                  {role === 'teacher' && (
                    <th className="px-4 py-3 font-semibold text-gray-700">
                      Action
                    </th>
                  )}
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {students.map((student) => {
                  const preview = calculatePreview(
                    scores[student.id] ?? ''
                  );

                  const isSaving = savingStudent === student.id;

                  return (
                    <tr key={student.id}>
                      <td className="px-4 py-4 font-medium text-slate-800">
                        {student.firstName} {student.lastName}
                        <p className="mt-1 text-xs text-gray-500">
                          {student.class} - {student.stream}
                        </p>
                      </td>

                      <td className="px-4 py-4">
                        {role === 'teacher' ? (
                          <input
                            type="number"
                            min="0"
                            max={assessment.maxScore}
                            step="1"
                            value={scores[student.id] ?? ''}
                            onChange={(event) => {
                              setScores((current) => ({
                                ...current,
                                [student.id]: event.target.value,
                              }));
                              setError('');
                              setSuccess('');
                            }}
                            disabled={!isAssessmentEditable || isSaving}
                            aria-label={`Score for ${student.firstName} ${student.lastName}`}
                            className="w-24 rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none disabled:bg-gray-100"
                          />
                        ) : (
                          student.mark?.score ?? '--'
                        )}
                      </td>

                      <td className="px-4 py-4 text-gray-700">
                        {preview ? `${preview.percentage}%` : '--'}
                      </td>

                      <td className="px-4 py-4">
                        {preview ? (
                          <span className="rounded-full bg-blue-50 px-3 py-1 font-semibold text-blue-700">
                            {preview.grade}
                          </span>
                        ) : (
                          '--'
                        )}
                      </td>

                      <td className="px-4 py-4 text-gray-600">
                        {preview?.remark ?? '--'}
                      </td>

                      {role === 'teacher' && (
                        <td className="px-4 py-4">
                          <div className="space-y-1">
                            <button
                              type="button"
                              onClick={() => void saveStudentMark(student)}
                              disabled={!isAssessmentEditable || isSaving}
                              className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                            >
                              {isSaving
                                ? 'Saving...'
                                : student.mark
                                  ? 'Update'
                                  : 'Save'}
                            </button>

                            {student.mark && (
                              <p className="text-xs text-emerald-700">
                                Mark recorded
                              </p>
                            )}
                          </div>
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}



