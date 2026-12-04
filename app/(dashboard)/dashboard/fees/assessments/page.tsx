'use client';

import { FormEvent, useCallback, useEffect, useState } from 'react';
import { useAcademicPeriod } from '@/components/AcademicPeriodProvider';

interface Assessment {
  id: number;
  class: string;
  term: string;
  academicYear: number;
  amountDue: string;
  paymentCount: number;
}

const CLASSES = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6'];
const TERMS = ['Term 1', 'Term 2', 'Term 3'];

function formatCurrency(amount: string | number) {
  return `UGX ${Number(amount).toLocaleString('en-UG', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

async function fetchAssessments(
  academicYear?: number | null,
  term?: string
): Promise<Assessment[]> {
  const params = new URLSearchParams();

  if (academicYear !== null && academicYear !== undefined) {
    params.set('academicYear', String(academicYear));
  }

  if (term) {
    params.set('term', term);
  }

  const query = params.toString();

  const response = await fetch(
    `/api/fees/assessments${query ? `?${query}` : ''}`,
    {
      method: 'GET',
      cache: 'no-store',
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || 'Could not retrieve fee assessments.');
  }

  return result.assessments ?? [];
}

export default function FeeAssessmentsPage() {
  const {
    calendar,
    loading: calendarLoading,
    error: calendarError,
    selectedAcademicYear,
    selectedTerm,
  } = useAcademicPeriod();

  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [className, setClassName] = useState('S1');
  const [term, setTerm] = useState('Term 1');
  const [academicYear, setAcademicYear] = useState(
    String(new Date().getFullYear())
  );
  const [amountDue, setAmountDue] = useState('');
  const [editingAssessment, setEditingAssessment] =
    useState<Assessment | null>(null);
  const [deletingAssessmentId, setDeletingAssessmentId] =
    useState<number | null>(null);

  const activeAcademicYear = calendar?.currentAcademicYear?.year ?? null;
  const activeTerm = calendar?.activeTerm?.name ?? '';

  const formAcademicYear = editingAssessment
    ? academicYear
    : calendar?.configured
      ? String(activeAcademicYear ?? '')
      : academicYear;

  const formTerm = editingAssessment
    ? term
    : calendar?.configured
      ? activeTerm
      : term;

  const canCreateAssessment =
    !calendarLoading &&
    !calendarError &&
    (
      !calendar?.configured ||
      Boolean(
        activeAcademicYear !== null &&
        activeTerm &&
        selectedAcademicYear === activeAcademicYear &&
        (!selectedTerm || selectedTerm === activeTerm)
      )
    );

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadAssessments = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const data = await fetchAssessments(
        calendar?.configured ? selectedAcademicYear : null,
        calendar?.configured ? selectedTerm : ''
      );

      setAssessments(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred while loading assessments.'
      );
    } finally {
      setLoading(false);
    }
  }, [
    calendar,
    selectedAcademicYear,
    selectedTerm,
  ]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadAssessments();
    }, 0);

    return () => window.clearTimeout(timer);
  }, [loadAssessments]);

  function startEditing(assessment: Assessment) {
    setEditingAssessment(assessment);
    setClassName(assessment.class);
    setTerm(assessment.term);
    setAcademicYear(String(assessment.academicYear));
    setAmountDue(assessment.amountDue);
    setError('');
    setSuccess('');
    document
      .getElementById('fee-assessment-form')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function cancelEditing() {
    setEditingAssessment(null);
    setAmountDue('');
    setError('');
  }

  async function deleteAssessment(assessment: Assessment) {
    if (assessment.paymentCount > 0) {
      setError(
        'This assessment cannot be deleted because payments have been recorded against it.'
      );
      return;
    }

    if (
      !window.confirm(
        `Delete the ${assessment.class} ${assessment.term} ${assessment.academicYear} fee assessment?`
      )
    ) {
      return;
    }

    setDeletingAssessmentId(assessment.id);
    setError('');
    setSuccess('');

    try {
      const response = await fetch(
        `/api/fees/assessments?id=${assessment.id}`,
        { method: 'DELETE' }
      );
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Could not delete the assessment.');
      }

      if (editingAssessment?.id === assessment.id) {
        cancelEditing();
      }

      setSuccess(result.message || 'Fee assessment deleted successfully.');
      await loadAssessments();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred while deleting the assessment.'
      );
    } finally {
      setDeletingAssessmentId(null);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError('');
    setSuccess('');

    if (!canCreateAssessment) {
      setError(
        'Fee assessments can only be created or edited for the active academic year and term.'
      );
      return;
    }

    const year = Number(formAcademicYear);
    const amount = Number(amountDue);

    if (
      !Number.isInteger(year) ||
      year < 2000 ||
      year > 2100
    ) {
      setError('Enter a valid academic year between 2000 and 2100.');
      return;
    }

    if (
      !Number.isFinite(amount) ||
      amount <= 0 ||
      amount > 9999999999.99 ||
      !/^(?:0|[1-9]\d*)(?:\.\d{1,2})?$/.test(amountDue.trim())
    ) {
      setError('Enter a valid fee amount with no more than two decimal places.');
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch('/api/fees/assessments', {
        method: editingAssessment ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...(editingAssessment ? { id: editingAssessment.id } : {}),
          class: className,
          term: formTerm,
          academic_year: year,
          amount_due: amount,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Could not create the assessment.');
      }

      setSuccess(
        `Fee assessment for ${className}, ${formTerm}, ${year} ${editingAssessment ? 'updated' : 'created'} successfully.`
      );

      setAmountDue('');
      setEditingAssessment(null);

      await loadAssessments();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred while creating the assessment.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Fee Assessments
            </h1>
            <p className="mt-2 text-slate-500">
              Configure tuition fees for each class, term and academic year.
            </p>
          </div>

          <a
            href="/dashboard"
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-gray-50"
          >
            Back to Dashboard
          </a>
        </div>
      </div>

      {calendarError && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          The academic calendar could not be verified. Creating and editing assessments is disabled.
          {' '}{calendarError}
        </div>
      )}

      {!calendarError && calendar?.configured && !canCreateAssessment && (
        <div
          role="status"
          className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
        >
          You are viewing a historical year or a non-active term.
          Fee assessments can only be created or edited in the currently active academic year and term.
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {success && (
        <div
          role="status"
          className="rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
        >
          {success}
        </div>
      )}

      <section
        id="fee-assessment-form"
        className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
      >
        <div className="mb-6">
          <h2 className="text-xl font-bold text-slate-800">
            {editingAssessment
              ? 'Edit Fee Assessment'
              : 'Configure New Assessment'}
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Set the total fee payable by students in a particular class for a
            given term.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label
                htmlFor="class"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Class
              </label>

              <select
                id="class"
                value={className}
                onChange={(event) => setClassName(event.target.value)}
                required
                disabled={
                  submitting ||
                  Boolean(editingAssessment && editingAssessment.paymentCount > 0)
                }
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                {CLASSES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="term"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Academic Term
              </label>

              <select
                id="term"
                value={term}
                onChange={(event) => setTerm(event.target.value)}
                required
                disabled={
                  submitting ||
                  Boolean(editingAssessment && editingAssessment.paymentCount > 0)
                }
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                {TERMS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="academicYear"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Academic Year
              </label>

              <input
                id="academicYear"
                type="number"
                min="2000"
                max="2100"
                step="1"
                value={academicYear}
                onChange={(event) => setAcademicYear(event.target.value)}
                required
                disabled={
                  submitting ||
                  Boolean(editingAssessment && editingAssessment.paymentCount > 0)
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="amountDue"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Total Fee Amount (UGX)
              </label>

              <input
                id="amountDue"
                type="number"
                min="0.01"
                max="9999999999.99"
                step="0.01"
                value={amountDue}
                onChange={(event) => setAmountDue(event.target.value)}
                placeholder="e.g. 450000"
                required
                disabled={submitting}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />

              <p className="mt-1 text-xs text-gray-400">
                Enter the full amount payable for the selected term.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-gray-100 pt-5">
            <button
              type="submit"
              disabled={submitting || !canCreateAssessment}
              className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting
                ? editingAssessment
                  ? 'Saving Changes...'
                  : 'Creating Assessment...'
                : editingAssessment
                  ? 'Save Changes'
                  : 'Create Assessment'}
            </button>

            {editingAssessment && (
              <button
                type="button"
                onClick={cancelEditing}
                disabled={submitting}
                className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-60"
              >
                Cancel Edit
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                if (editingAssessment) {
                  cancelEditing();
                }
                setAmountDue('');
                setError('');
                setSuccess('');
              }}
              disabled={submitting}
              className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-60"
            >
              Clear Form
            </button>
          </div>
        </form>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Existing Assessments
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {assessments.length} assessment
              {assessments.length === 1 ? '' : 's'} configured.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void loadAssessments()}
            disabled={loading}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-gray-50 disabled:opacity-60"
          >
            {loading ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>

        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 font-semibold text-gray-700">Class</th>
                <th className="px-6 py-4 font-semibold text-gray-700">Term</th>
                <th className="px-6 py-4 font-semibold text-gray-700">
                  Academic Year
                </th>
                <th className="px-6 py-4 font-semibold text-gray-700">
                  Amount Due
                </th>
                <th className="px-6 py-4 font-semibold text-gray-700">
                  Payments Recorded
                </th>
                <th className="px-6 py-4 font-semibold text-gray-700">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-10 text-center text-gray-500"
                  >
                    Loading fee assessments...
                  </td>
                </tr>
              ) : assessments.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-10 text-center text-gray-500"
                  >
                    No fee assessments have been configured yet.
                  </td>
                </tr>
              ) : (
                assessments.map((assessment) => (
                  <tr
                    key={assessment.id}
                    className="transition hover:bg-gray-50"
                  >
                    <td className="px-6 py-4 font-semibold text-slate-800">
                      {assessment.class}
                    </td>
                    <td className="px-6 py-4 text-gray-700">
                      {assessment.term}
                    </td>
                    <td className="px-6 py-4 text-gray-700">
                      {assessment.academicYear}
                    </td>
                    <td className="px-6 py-4 font-semibold text-slate-800">
                      {formatCurrency(assessment.amountDue)}
                    </td>
                    <td className="px-6 py-4 text-gray-700">
                      {assessment.paymentCount}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => startEditing(assessment)}
                          disabled={
                            submitting ||
                            deletingAssessmentId !== null ||
                            (
                              calendar?.configured &&
                              (
                                assessment.academicYear !== activeAcademicYear ||
                                assessment.term !== activeTerm
                              )
                            )
                          }
                          title={
                            calendar?.configured &&
                            (
                              assessment.academicYear !== activeAcademicYear ||
                              assessment.term !== activeTerm
                            )
                              ? 'Only assessments in the active year and term can be edited.'
                              : undefined
                          }
                          className="rounded-md border border-blue-200 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => void deleteAssessment(assessment)}
                          disabled={
                            assessment.paymentCount > 0 ||
                            submitting ||
                            deletingAssessmentId !== null
                          }
                          title={
                            assessment.paymentCount > 0
                              ? 'Cannot delete an assessment with recorded payments.'
                              : undefined
                          }
                          className="rounded-md border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {deletingAssessmentId === assessment.id
                            ? 'Deleting...'
                            : 'Delete'}
                        </button>
                        {assessment.paymentCount > 0 && (
                          <span className="self-center text-xs text-gray-500">
                            Payments recorded
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">
        <strong>Important:</strong> Each class can have one assessment per
        academic term and year. Assessments with recorded payments cannot be
        deleted, and their class, term and year cannot be changed.
      </div>
    </div>
  );
}

