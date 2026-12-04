'use client';

import { useCallback, useEffect, useState } from 'react';
import { useAcademicPeriod } from '@/components/AcademicPeriodProvider';

interface Assignment {
  id: number;
  teacherId: number;
  class: string;
  stream: string;
  subject: string;
  teacher?: {
    id: number;
    email: string;
  };
}

interface GradingScale {
  id: number;
  name: string;
}

interface Assessment {
  id: number;
  name: string;
  term: string;
  academicYear: number;
  maxScore: number;
  markCount: number;
  assignment: Assignment;
  gradingScale: {
    id: number;
    name: string;
  };
  createdAt: string;
}

interface AcademicAssessmentManagerProps {
  role: 'admin' | 'teacher';
}

export default function AcademicAssessmentManager({
  role,
}: AcademicAssessmentManagerProps) {
  const currentYear = new Date().getFullYear();

  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [gradingScales, setGradingScales] = useState<GradingScale[]>([]);
  const [assessments, setAssessments] = useState<Assessment[]>([]);

  const [assignmentId, setAssignmentId] = useState('');
  const [gradingScaleId, setGradingScaleId] = useState('');
  const [name, setName] = useState('');
  const [term, setTerm] = useState('Term 1');
  const [academicYear, setAcademicYear] = useState(String(currentYear));
  const [maxScore, setMaxScore] = useState('100');

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const {
    calendar,
    loading: calendarLoading,
    error: calendarError,
    selectedAcademicYear,
    selectedTerm,
    selectedYear,
    isActivePeriod,
  } = useAcademicPeriod();

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      if (role === 'teacher') {
        const [assignmentResponse, scaleResponse] = await Promise.all([
          fetch('/api/teacher/assignments', { cache: 'no-store' }),
          fetch('/api/teacher/grading-scales', { cache: 'no-store' }),
        ]);

        const [assignmentData, scaleData] = await Promise.all([
          assignmentResponse.json(),
          scaleResponse.json(),
        ]);

        if (!assignmentResponse.ok) {
          throw new Error(
            assignmentData.error || 'Failed to load teacher assignments.'
          );
        }

        if (!scaleResponse.ok) {
          throw new Error(
            scaleData.error || 'Failed to load grading scales.'
          );
        }

        const nextAssignments: Assignment[] = assignmentData.assignments ?? [];
        const nextScales: GradingScale[] = scaleData.gradingScales ?? [];

        setAssignments(nextAssignments);
        setGradingScales(nextScales);

        setAssignmentId((current) =>
          nextAssignments.some((item) => String(item.id) === current)
            ? current
            : nextAssignments.length > 0
              ? String(nextAssignments[0].id)
              : ''
        );

        setGradingScaleId((current) =>
          nextScales.some((item) => String(item.id) === current)
            ? current
            : nextScales.length > 0
              ? String(nextScales[0].id)
              : ''
        );
      }

      if (calendar?.configured && selectedAcademicYear === null) {
        setAssessments([]);
        return;
      }

      const assessmentParams = new URLSearchParams();

      if (calendar?.configured) {
        assessmentParams.set(
          'academicYear',
          String(selectedAcademicYear)
        );

        if (selectedTerm) {
          assessmentParams.set('term', selectedTerm);
        }
      }

      const assessmentQuery = assessmentParams.toString();
      const assessmentUrl = assessmentQuery
        ? `/api/teacher/assessments?${assessmentQuery}`
        : '/api/teacher/assessments';

      const assessmentResponse = await fetch(assessmentUrl, {
        cache: 'no-store',
      });

      const assessmentData = await assessmentResponse.json();

      if (!assessmentResponse.ok) {
        throw new Error(
          assessmentData.error || 'Failed to load academic assessments.'
        );
      }

      setAssessments(assessmentData.assessments ?? []);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to load academic assessment data.'
      );
    } finally {
      setLoading(false);
    }
  }, [calendar, role, selectedAcademicYear, selectedTerm]);

  useEffect(() => {
    if (calendarLoading || calendarError) {
      return;
    }

    const timer = window.setTimeout(() => {
      void loadData();
    }, 0);

    return () => window.clearTimeout(timer);
  }, [calendarLoading, calendarError, loadData]);
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (calendarError) {
      setError('Unable to verify the academic calendar. Please refresh and try again.');
      return;
    }

    if (!assignmentId || !gradingScaleId) {
      setError('Select a teacher assignment and grading scale.');
      return;
    }

    const activeYear = calendar?.configured
      ? selectedYear?.year
      : Number(academicYear);

    const activeTerm = calendar?.configured
      ? calendar.activeTerm?.name
      : term;

    if (
      calendar?.configured &&
      (
        !isActivePeriod ||
        !selectedYear?.isCurrent ||
        selectedYear.isClosed ||
        !calendar.activeTerm
      )
    ) {
      setError(
        'Assessments can only be created in the currently active academic year and term.'
      );
      return;
    }

    if (!activeTerm) {
      setError('There is no active academic term configured.');
      return;
    }

    const parsedYear = Number(activeYear);
    const parsedMaxScore = Number(maxScore);

    if (
      !Number.isSafeInteger(parsedYear) ||
      parsedYear < 2000 ||
      parsedYear > 2100
    ) {
      setError('Enter a valid academic year between 2000 and 2100.');
      return;
    }

    if (
      !Number.isSafeInteger(parsedMaxScore) ||
      parsedMaxScore < 1 ||
      parsedMaxScore > 100
    ) {
      setError('Maximum score must be between 1 and 100.');
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch('/api/teacher/assessments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          assignmentId: Number(assignmentId),
          gradingScaleId: Number(gradingScaleId),
          name: name.trim(),
          term: activeTerm,
          academicYear: parsedYear,
          maxScore: parsedMaxScore,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create academic assessment.');
      }

      setSuccess(data.message || 'Academic assessment created successfully.');
      setName('');
      await loadData();
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to create academic assessment.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  const canCreate =
    role === 'teacher' &&
    !calendarError &&
    assignments.length > 0 &&
    gradingScales.length > 0 &&
    (
      !calendar?.configured ||
      Boolean(
        isActivePeriod &&
        selectedYear?.isCurrent &&
        !selectedYear.isClosed &&
        calendar.activeTerm
      )
    );
  return (
    <div className="space-y-8">
      {role === 'teacher' && (
        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-slate-800">
            Create Academic Assessment
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Set up an assessment for an assigned class and subject.
          </p>
        </div>

        {!loading && assignments.length === 0 && (
          <div className="mb-5 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            No teacher assignments are available. An administrator must create
            a teacher assignment before an assessment can be created.
          </div>
        )}

        {!loading && gradingScales.length === 0 && (
          <div className="mb-5 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            No grading scales are available. An administrator must configure
            a grading scale before an assessment can be created.
          </div>
        )}

        {calendar?.configured && (
          <div className="mb-5 rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">
            Assessments can only be created in the currently active academic year and term.
            The year and term are controlled by the central Academic Calendar.
            Selecting another period changes the records being viewed, not the active school period.
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label htmlFor="assignmentId" className="mb-2 block text-sm font-semibold text-gray-700">
                Teacher Assignment
              </label>
              <select
                id="assignmentId"
                value={assignmentId}
                onChange={(event) => setAssignmentId(event.target.value)}
                required
                disabled={loading || submitting || assignments.length === 0}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3"
              >
                {assignments.length === 0 && (
                  <option value="">No assignments available</option>
                )}
                {assignments.map((assignment) => (
                  <option key={assignment.id} value={assignment.id}>
                    {assignment.class} - {assignment.stream} - {assignment.subject}
                    {assignment.teacher
                      ? ` (${assignment.teacher.email})`
                      : ''}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="gradingScaleId" className="mb-2 block text-sm font-semibold text-gray-700">
                Grading Scale
              </label>
              <select
                id="gradingScaleId"
                value={gradingScaleId}
                onChange={(event) => setGradingScaleId(event.target.value)}
                required
                disabled={loading || submitting || gradingScales.length === 0}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3"
              >
                {gradingScales.length === 0 && (
                  <option value="">No grading scales available</option>
                )}
                {gradingScales.map((scale) => (
                  <option key={scale.id} value={scale.id}>
                    {scale.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="assessmentName" className="mb-2 block text-sm font-semibold text-gray-700">
                Assessment Name
              </label>
              <input
                id="assessmentName"
                value={name}
                onChange={(event) => setName(event.target.value)}
                maxLength={100}
                placeholder="e.g. Beginning of Term Test"
                required
                disabled={submitting}
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
              />
            </div>

            <div>
              <label htmlFor="term" className="mb-2 block text-sm font-semibold text-gray-700">
                Academic Term
              </label>
              <select
                id="term"
                value={calendar?.configured ? (calendar.activeTerm?.name ?? '') : term}
                onChange={(event) => setTerm(event.target.value)}
                disabled={submitting || Boolean(calendar?.configured)}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3"
              >
                <option value="Term 1">Term 1</option>
                <option value="Term 2">Term 2</option>
                <option value="Term 3">Term 3</option>
              </select>
            </div>

            <div>
              <label htmlFor="academicYear" className="mb-2 block text-sm font-semibold text-gray-700">
                Academic Year
              </label>
              <input
                id="academicYear"
                type="number"
                min="2000"
                max="2100"
                step="1"
                value={calendar?.configured ? (selectedYear?.year?.toString() ?? '') : academicYear}
                onChange={(event) => setAcademicYear(event.target.value)}
                required
                disabled={submitting || Boolean(calendar?.configured)}
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
              />
            </div>

            <div>
              <label htmlFor="maxScore" className="mb-2 block text-sm font-semibold text-gray-700">
                Maximum Possible Score
              </label>
              <input
                id="maxScore"
                type="number"
                min="1"
                max="100"
                step="1"
                value={maxScore}
                onChange={(event) => setMaxScore(event.target.value)}
                required
                disabled={submitting}
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
              />
            </div>
          </div>

          {(error || calendarError) && (
            <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {error || calendarError}
            </div>
          )}

          {success && (
            <div role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
              {success}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || submitting || !canCreate}
            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {submitting ? 'Creating Assessment...' : 'Create Assessment'}
          </button>
        </form>
        </section>
      )}

      {role === 'admin' && (
        <div
          role="status"
          className="rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800"
        >
          You have view-only access to academic assessments. Only teachers can
          create assessments or enter and update student marks.
        </div>
      )}

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Academic Assessments
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {assessments.length} assessment{assessments.length === 1 ? '' : 's'} configured.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void loadData()}
            disabled={loading}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-gray-50 disabled:opacity-50"
          >
            {loading ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>

        {loading ? (
          <div className="rounded-lg border bg-white p-8 text-center text-gray-500">
            Loading academic assessments...
          </div>
        ) : assessments.length === 0 ? (
          <div className="rounded-lg border border-dashed bg-white p-10 text-center text-gray-500">
            No academic assessments have been created yet.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
            <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-5 py-3 font-semibold text-gray-700">Assessment</th>
                  <th className="px-5 py-3 font-semibold text-gray-700">Class / Stream</th>
                  <th className="px-5 py-3 font-semibold text-gray-700">Subject</th>
                  <th className="px-5 py-3 font-semibold text-gray-700">Term / Year</th>
                  <th className="px-5 py-3 font-semibold text-gray-700">Max Score</th>
                  <th className="px-5 py-3 font-semibold text-gray-700">Grading Scale</th>
                  <th className="px-5 py-3 font-semibold text-gray-700">Marks Entered</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {assessments.map((assessment) => (
                  <tr key={assessment.id}>
                    <td className="px-5 py-4 font-semibold text-slate-800">
                      {assessment.name}
                      {assessment.assignment.teacher?.email && (
                        <p className="mt-1 text-xs font-normal text-gray-500">
                          {assessment.assignment.teacher.email}
                        </p>
                      )}
                    </td>
                    <td className="px-5 py-4 text-gray-700">
                      {assessment.assignment.class} - {assessment.assignment.stream}
                    </td>
                    <td className="px-5 py-4 text-gray-700">
                      {assessment.assignment.subject}
                    </td>
                    <td className="px-5 py-4 text-gray-700">
                      {assessment.term}, {assessment.academicYear}
                    </td>
                    <td className="px-5 py-4 text-gray-700">
                      {assessment.maxScore}
                    </td>
                    <td className="px-5 py-4 text-gray-700">
                      {assessment.gradingScale.name}
                    </td>
                    <td className="px-5 py-4 text-gray-700">
                      <div className="space-y-2">
                        <span>{assessment.markCount}</span>
                        <div>
                          <a
                            href={`/dashboard/assessments/${assessment.id}/marks`}
                            className="inline-block rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                          >
                            {role === 'teacher' ? 'Manage Marks' : 'View Marks'}
                          </a>
                        </div>
                      </div>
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





