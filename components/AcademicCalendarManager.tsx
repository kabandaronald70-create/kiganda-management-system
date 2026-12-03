'use client';

import { useCallback, useEffect, useState } from 'react';

interface AcademicTerm {
  id: number;
  academicYearId: number;
  termNumber: number;
  startDate: string;
  endDate: string;
  isActive: boolean;
}

interface AcademicYear {
  id: number;
  year: number;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  isClosed: boolean;
  terms: AcademicTerm[];
}

interface AuditRecord {
  id: number;
  actorId: number;
  action: string;
  entityType: string;
  entityId: number;
  oldValues: unknown;
  newValues: unknown;
  createdAt: string;
}

interface TermForm {
  termNumber: number;
  id?: number;
  startDate: string;
  endDate: string;
}

const EMPTY_TERMS: TermForm[] = [
  { termNumber: 1, startDate: '', endDate: '' },
  { termNumber: 2, startDate: '', endDate: '' },
  { termNumber: 3, startDate: '', endDate: '' },
];

function dateValue(value: string): string {
  return new Date(value).toISOString().slice(0, 10);
}

function displayDate(value: string): string {
  return new Date(value).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function statusLabel(year: AcademicYear): string {
  if (year.isClosed) return 'Closed historical';
  if (year.isCurrent) return 'Current academic year';
  return 'Draft';
}

function statusClasses(year: AcademicYear): string {
  if (year.isClosed) return 'bg-slate-100 text-slate-600';
  if (year.isCurrent) return 'bg-emerald-100 text-emerald-800';
  return 'bg-amber-100 text-amber-800';
}

function validateDates(
  startDate: string,
  endDate: string,
  terms: TermForm[],
): string {
  if (!startDate || !endDate || startDate >= endDate) {
    return 'Enter a valid academic year start date and end date.';
  }

  if (terms.length !== 3) {
    return 'An academic year must contain exactly three terms.';
  }

  const sorted = [...terms].sort((a, b) => a.termNumber - b.termNumber);

  for (let index = 0; index < sorted.length; index += 1) {
    const term = sorted[index];

    if (!term.startDate || !term.endDate || term.startDate >= term.endDate) {
      return `Enter valid start and end dates for Term ${term.termNumber}.`;
    }

    if (term.startDate < startDate || term.endDate > endDate) {
      return `Term ${term.termNumber} must fall within the academic year dates.`;
    }

    if (index > 0 && term.startDate <= sorted[index - 1].endDate) {
      return 'Terms must be chronological and must not overlap.';
    }
  }

  return '';
}

export default function AcademicCalendarManager() {
  const [years, setYears] = useState<AcademicYear[]>([]);
  const [auditRecords, setAuditRecords] = useState<AuditRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [yearNumber, setYearNumber] = useState('');
  const [yearStart, setYearStart] = useState('');
  const [yearEnd, setYearEnd] = useState('');
  const [newTerms, setNewTerms] = useState<TermForm[]>(
    EMPTY_TERMS.map((term) => ({ ...term })),
  );

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editStart, setEditStart] = useState('');
  const [editEnd, setEditEnd] = useState('');
  const [editTerms, setEditTerms] = useState<TermForm[]>([]);

  const [activationYearId, setActivationYearId] = useState('');
  const [activationTermId, setActivationTermId] = useState('');

  const loadCalendar = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/admin/academic-calendar', {
        cache: 'no-store',
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to load the academic calendar.');
      }

      setYears(data.academicYears ?? []);
      setAuditRecords(data.auditRecords ?? []);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to load the academic calendar.',
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function initialLoad() {
      try {
        const response = await fetch('/api/admin/academic-calendar', {
          cache: 'no-store',
        });
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'Failed to load the academic calendar.');
        }

        if (!cancelled) {
          setYears(data.academicYears ?? []);
          setAuditRecords(data.auditRecords ?? []);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Failed to load the academic calendar.',
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void initialLoad();

    return () => {
      cancelled = true;
    };
  }, []);

  function updateTerm(
    terms: TermForm[],
    setTerms: (value: TermForm[]) => void,
    index: number,
    field: 'startDate' | 'endDate',
    value: string,
  ) {
    setTerms(
      terms.map((term, termIndex) =>
        termIndex === index ? { ...term, [field]: value } : term,
      ),
    );
  }

  async function createYear(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSuccess('');

    const parsedYear = Number(yearNumber);

    if (
      !Number.isSafeInteger(parsedYear) ||
      parsedYear < 1900 ||
      parsedYear > 2200
    ) {
      setError('Enter an academic year number between 1900 and 2200.');
      return;
    }

    const validation = validateDates(yearStart, yearEnd, newTerms);

    if (validation) {
      setError(validation);
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch('/api/admin/academic-calendar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          year: parsedYear,
          startDate: yearStart,
          endDate: yearEnd,
          terms: newTerms,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create the academic year.');
      }

      setSuccess(data.message || 'Academic year created successfully.');
      setYearNumber('');
      setYearStart('');
      setYearEnd('');
      setNewTerms(EMPTY_TERMS.map((term) => ({ ...term })));

      await loadCalendar();
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : 'Failed to create the academic year.',
      );
    } finally {
      setSubmitting(false);
    }
  }

  function beginEdit(year: AcademicYear) {
    if (year.isClosed) return;

    setEditingId(year.id);
    setEditStart(dateValue(year.startDate));
    setEditEnd(dateValue(year.endDate));
    setEditTerms(
      year.terms.map((term) => ({
        id: term.id,
        termNumber: term.termNumber,
        startDate: dateValue(term.startDate),
        endDate: dateValue(term.endDate),
      })),
    );
    setError('');
    setSuccess('');
  }

  async function saveEdit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (editingId === null) return;

    setError('');
    setSuccess('');

    const validation = validateDates(editStart, editEnd, editTerms);

    if (validation) {
      setError(validation);
      return;
    }

    if (editTerms.some((term) => !term.id)) {
      setError('Existing term IDs are missing. Refresh and try again.');
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch('/api/admin/academic-calendar', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          academicYearId: editingId,
          startDate: editStart,
          endDate: editEnd,
          terms: editTerms,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to update the academic calendar.');
      }

      setSuccess(data.message || 'Academic calendar updated successfully.');
      setEditingId(null);
      await loadCalendar();
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : 'Failed to update the academic calendar.',
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function activateTerm(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSuccess('');

    const academicYearId = Number(activationYearId);
    const termId = Number(activationTermId);

    if (
      !Number.isSafeInteger(academicYearId) ||
      academicYearId <= 0 ||
      !Number.isSafeInteger(termId) ||
      termId <= 0
    ) {
      setError('Select an open academic year and one of its terms.');
      return;
    }

    const selectedYear = years.find((year) => year.id === academicYearId);

    if (!selectedYear || selectedYear.isClosed) {
      setError('Closed historical academic years cannot be activated.');
      return;
    }

    if (!selectedYear.terms.some((term) => term.id === termId)) {
      setError('The selected term does not belong to that academic year.');
      return;
    }

    const confirmed = window.confirm(
      `Activate Term ${selectedYear.terms.find((term) => term.id === termId)?.termNumber} of ${selectedYear.year}? This will make that year current and close the previously current academic year.`,
    );

    if (!confirmed) return;

    setSubmitting(true);

    try {
      const response = await fetch('/api/admin/academic-calendar/activate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ academicYearId, termId }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to activate the academic term.');
      }

      setSuccess(data.message || 'Academic term activated successfully.');
      setActivationYearId('');
      setActivationTermId('');
      await loadCalendar();
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : 'Failed to activate the academic term.',
      );
    } finally {
      setSubmitting(false);
    }
  }

  const openYears = years.filter((year) => !year.isClosed);
  const currentYear = years.find((year) => year.isCurrent);
  const activeTerm = years.flatMap((year) => year.terms).find((term) => term.isActive);

  const selectedActivationYear = openYears.find(
    (year) => year.id === Number(activationYearId),
  );

  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-blue-200 bg-blue-50 p-5">
        <h2 className="font-bold text-blue-900">Academic calendar configuration</h2>
        <p className="mt-2 text-sm leading-6 text-blue-800">
          Configure official academic year and term dates here. Creating a calendar
          does not activate it. Activation is a separate administrator action.
          Existing student, assessment, attendance and fee records are not changed
          by creating or editing calendar dates.
        </p>
        <p className="mt-2 text-sm font-semibold text-blue-900">
          No official dates have been configured automatically.
        </p>
      </section>

      {error && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {success && (
        <div role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
          {success}
        </div>
      )}

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Configured years</p>
          <p className="mt-2 text-3xl font-bold text-slate-800">{years.length}</p>
        </div>
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Current academic year</p>
          <p className="mt-2 text-xl font-bold text-slate-800">
            {currentYear?.year ?? 'Not activated'}
          </p>
        </div>
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Active term</p>
          <p className="mt-2 text-xl font-bold text-slate-800">
            {activeTerm ? `Term ${activeTerm.termNumber}` : 'None'}
          </p>
        </div>
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Closed historical years</p>
          <p className="mt-2 text-3xl font-bold text-slate-800">
            {years.filter((year) => year.isClosed).length}
          </p>
        </div>
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-slate-800">Create academic year</h2>
          <p className="mt-1 text-sm text-gray-500">
            Enter the official dates and configure all three terms. The new year
            will remain an inactive draft until explicitly activated.
          </p>
        </div>

        <form onSubmit={createYear} className="space-y-6">
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label htmlFor="calendarYear" className="mb-2 block text-sm font-semibold text-gray-700">
                Academic year number
              </label>
              <input
                id="calendarYear"
                type="number"
                min="1900"
                max="2200"
                value={yearNumber}
                onChange={(event) => setYearNumber(event.target.value)}
                placeholder="e.g. 2027"
                required
                disabled={submitting}
                className="w-full rounded-lg border border-gray-300 px-3 py-3"
              />
            </div>
            <div>
              <label htmlFor="yearStart" className="mb-2 block text-sm font-semibold text-gray-700">
                Academic year start
              </label>
              <input
                id="yearStart"
                type="date"
                value={yearStart}
                onChange={(event) => setYearStart(event.target.value)}
                required
                disabled={submitting}
                className="w-full rounded-lg border border-gray-300 px-3 py-3"
              />
            </div>
            <div>
              <label htmlFor="yearEnd" className="mb-2 block text-sm font-semibold text-gray-700">
                Academic year end
              </label>
              <input
                id="yearEnd"
                type="date"
                value={yearEnd}
                onChange={(event) => setYearEnd(event.target.value)}
                required
                disabled={submitting}
                className="w-full rounded-lg border border-gray-300 px-3 py-3"
              />
            </div>
          </div>

          <div>
            <h3 className="mb-3 font-bold text-slate-800">Term dates</h3>
            <div className="grid gap-4 lg:grid-cols-3">
              {newTerms.map((term, index) => (
                <div key={term.termNumber} className="rounded-lg border bg-gray-50 p-4">
                  <h4 className="mb-4 font-bold text-slate-800">
                    Term {term.termNumber}
                  </h4>
                  <label htmlFor={`new-term-${index}-start`} className="mb-1 block text-xs font-semibold text-gray-600">
                    Start date
                  </label>
                  <input
                    id={`new-term-${index}-start`}
                    type="date"
                    value={term.startDate}
                    onChange={(event) =>
                      updateTerm(newTerms, setNewTerms, index, 'startDate', event.target.value)
                    }
                    required
                    disabled={submitting}
                    className="mb-3 w-full rounded-lg border border-gray-300 bg-white px-3 py-2"
                  />
                  <label htmlFor={`new-term-${index}-end`} className="mb-1 block text-xs font-semibold text-gray-600">
                    End date
                  </label>
                  <input
                    id={`new-term-${index}-end`}
                    type="date"
                    value={term.endDate}
                    onChange={(event) =>
                      updateTerm(newTerms, setNewTerms, index, 'endDate', event.target.value)
                    }
                    required
                    disabled={submitting}
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2"
                  />
                </div>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {submitting ? 'Creating...' : 'Create inactive academic year'}
          </button>
        </form>
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-5">
          <h2 className="text-xl font-bold text-slate-800">Activate academic term</h2>
          <p className="mt-1 text-sm text-gray-500">
            Choose an open academic year and one of its terms. Activation is
            manual; the term does not have to have reached its start date.
          </p>
        </div>

        <form onSubmit={activateTerm} className="grid gap-4 md:grid-cols-3 md:items-end">
          <div>
            <label htmlFor="activationYear" className="mb-2 block text-sm font-semibold text-gray-700">
              Academic year
            </label>
            <select
              id="activationYear"
              value={activationYearId}
              onChange={(event) => {
                setActivationYearId(event.target.value);
                setActivationTermId('');
              }}
              disabled={submitting || openYears.length === 0}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3"
            >
              <option value="">Select an open year</option>
              {openYears.map((year) => (
                <option key={year.id} value={year.id}>
                  {year.year}{year.isCurrent ? ' (Current)' : ' (Draft)'}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="activationTerm" className="mb-2 block text-sm font-semibold text-gray-700">
              Term
            </label>
            <select
              id="activationTerm"
              value={activationTermId}
              onChange={(event) => setActivationTermId(event.target.value)}
              disabled={submitting || !selectedActivationYear}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3"
            >
              <option value="">Select a term</option>
              {selectedActivationYear?.terms.map((term) => (
                <option key={term.id} value={term.id}>
                  Term {term.termNumber}{term.isActive ? ' (Active)' : ''}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={submitting || !activationYearId || !activationTermId}
            className="rounded-lg bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
          >
            {submitting ? 'Activating...' : 'Activate selected term'}
          </button>
        </form>

        {openYears.length === 0 && (
          <p className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
            Create and configure an academic year before activating a term.
          </p>
        )}
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-800">Academic years and terms</h2>
            <p className="mt-1 text-sm text-gray-500">
              {years.length} configured academic year{years.length === 1 ? '' : 's'}.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void loadCalendar()}
            disabled={loading || submitting}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-gray-50 disabled:opacity-50"
          >
            {loading ? 'Refreshing...' : 'Refresh calendar'}
          </button>
        </div>

        {loading ? (
          <div className="rounded-lg border bg-white p-8 text-center text-gray-500">
            Loading academic calendar...
          </div>
        ) : years.length === 0 ? (
          <div className="rounded-xl border border-dashed bg-white p-10 text-center">
            <h3 className="font-semibold text-slate-800">No academic years configured</h3>
            <p className="mt-2 text-sm text-gray-500">
              Official academic years and term dates have not yet been entered.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {years.map((year) => (
              <article key={year.id} className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold text-slate-800">{year.year}</h3>
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClasses(year)}`}>
                        {statusLabel(year)}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-gray-500">
                      {displayDate(year.startDate)} – {displayDate(year.endDate)}
                    </p>
                  </div>

                  {!year.isClosed && (
                    <button
                      type="button"
                      onClick={() => beginEdit(year)}
                      disabled={submitting}
                      className="rounded-lg border border-blue-200 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50 disabled:opacity-50"
                    >
                      Edit dates
                    </button>
                  )}

                  {year.isClosed && (
                    <span className="text-xs font-semibold text-slate-500">
                      Read-only
                    </span>
                  )}
                </div>

                {editingId === year.id ? (
                  <form onSubmit={saveEdit} className="space-y-5 bg-blue-50/50 p-5">
                    <h4 className="font-bold text-slate-800">
                      Edit {year.year} calendar dates
                    </h4>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <label htmlFor="editYearStart" className="mb-1 block text-sm font-semibold text-gray-700">
                          Academic year start
                        </label>
                        <input
                          id="editYearStart"
                          type="date"
                          value={editStart}
                          onChange={(event) => setEditStart(event.target.value)}
                          required
                          disabled={submitting}
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2"
                        />
                      </div>
                      <div>
                        <label htmlFor="editYearEnd" className="mb-1 block text-sm font-semibold text-gray-700">
                          Academic year end
                        </label>
                        <input
                          id="editYearEnd"
                          type="date"
                          value={editEnd}
                          onChange={(event) => setEditEnd(event.target.value)}
                          required
                          disabled={submitting}
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 lg:grid-cols-3">
                      {editTerms.map((term, index) => (
                        <div key={term.id} className="rounded-lg border bg-white p-4">
                          <h5 className="mb-3 font-semibold text-slate-800">
                            Term {term.termNumber}
                          </h5>
                          <label htmlFor={`edit-term-${index}-start`} className="mb-1 block text-xs font-semibold text-gray-600">
                            Start date
                          </label>
                          <input
                            id={`edit-term-${index}-start`}
                            type="date"
                            value={term.startDate}
                            onChange={(event) =>
                              updateTerm(editTerms, setEditTerms, index, 'startDate', event.target.value)
                            }
                            required
                            disabled={submitting}
                            className="mb-3 w-full rounded-lg border border-gray-300 px-3 py-2"
                          />
                          <label htmlFor={`edit-term-${index}-end`} className="mb-1 block text-xs font-semibold text-gray-600">
                            End date
                          </label>
                          <input
                            id={`edit-term-${index}-end`}
                            type="date"
                            value={term.endDate}
                            onChange={(event) =>
                              updateTerm(editTerms, setEditTerms, index, 'endDate', event.target.value)
                            }
                            required
                            disabled={submitting}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2"
                          />
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                      >
                        {submitting ? 'Saving...' : 'Save calendar dates'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        disabled={submitting}
                        className="rounded-lg border border-gray-300 bg-white px-5 py-2 font-semibold text-gray-700 hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="grid gap-3 p-5 md:grid-cols-3">
                    {year.terms.map((term) => (
                      <div key={term.id} className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="font-bold text-slate-800">
                            Term {term.termNumber}
                          </h4>
                          {term.isActive && (
                            <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-800">
                              Active
                            </span>
                          )}
                        </div>
                        <p className="mt-3 text-sm text-gray-600">
                          {displayDate(term.startDate)}
                        </p>
                        <p className="text-sm text-gray-600">
                          to {displayDate(term.endDate)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-5">
          <h2 className="text-xl font-bold text-slate-800">Calendar audit history</h2>
          <p className="mt-1 text-sm text-gray-500">
            The latest {auditRecords.length} recorded calendar changes.
          </p>
        </div>

        {loading ? (
          <p className="py-6 text-center text-sm text-gray-500">Loading audit history...</p>
        ) : auditRecords.length === 0 ? (
          <div className="rounded-lg border border-dashed p-8 text-center text-sm text-gray-500">
            No calendar changes have been recorded.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 font-semibold text-gray-700">Date and time</th>
                  <th className="px-4 py-3 font-semibold text-gray-700">Action</th>
                  <th className="px-4 py-3 font-semibold text-gray-700">Record</th>
                  <th className="px-4 py-3 font-semibold text-gray-700">Actor ID</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {auditRecords.map((record) => (
                  <tr key={record.id}>
                    <td className="whitespace-nowrap px-4 py-3 text-gray-600">
                      {new Date(record.createdAt).toLocaleString('en-GB')}
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-700">
                        {record.action}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-700">
                      {record.entityType} #{record.entityId}
                    </td>
                    <td className="px-4 py-3 text-gray-600">{record.actorId}</td>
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
