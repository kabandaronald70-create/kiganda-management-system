'use client';

import { useEffect, useState } from 'react';
import { useAcademicPeriod } from '@/components/AcademicPeriodProvider';

interface StudentOption {
  id: number;
  firstName: string;
  lastName: string;
}

interface Payment {
  id: number;
  receiptNumber: string;
  date: string;
  amount: string;
  student: {
    id: number;
    firstName: string;
    lastName: string;
  };
  assessment: {
    id: number;
    class: string;
    term: string;
    academicYear: number;
    amountDue: string;
  };
  balance: {
    amountPaid: string;
    outstandingBalance: string;
  };
}

interface HistoryResponse {
  payments: Payment[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

interface StudentResponse {
  students: StudentOption[];
}

const CLASSES = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6'];
const TERMS = ['Term 1', 'Term 2', 'Term 3'];

const PAGE_SIZE = 25;

function formatCurrency(amount: string | number) {
  return `UGX ${Number(amount).toLocaleString('en-UG', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en-UG', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(value));
}

async function fetchHistory(
  filters: {
    studentId: string;
    className: string;
    term: string;
    academicYear: string;
  },
  page: number
): Promise<HistoryResponse> {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(PAGE_SIZE),
  });

  if (filters.studentId) params.set('studentId', filters.studentId);
  if (filters.className) params.set('class', filters.className);
  if (filters.term) params.set('term', filters.term);
  if (filters.academicYear) {
    params.set('academicYear', filters.academicYear);
  }

  const response = await fetch(
    `/api/fees/history?${params.toString()}`,
    { cache: 'no-store' }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || 'Could not retrieve payment history.');
  }

  return result as HistoryResponse;
}

async function fetchStudents(): Promise<StudentOption[]> {
  const response = await fetch('/api/fees/students', {
    cache: 'no-store',
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || 'Could not retrieve students.');
  }

  return (result as StudentResponse).students ?? [];
}

export default function FeeHistoryPage() {
  const {
    calendar,
    loading: calendarLoading,
    error: calendarError,
    selectedAcademicYear,
    selectedTerm,
  } = useAcademicPeriod();

  const [students, setStudents] = useState<StudentOption[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);

  const [studentId, setStudentId] = useState('');
  const [className, setClassName] = useState('');
  const [term, setTerm] = useState('');
  const [academicYear, setAcademicYear] = useState('');

  const [appliedFilters, setAppliedFilters] = useState({
    studentId: '',
    className: '',
    term: '',
    academicYear: '',
  });

  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const filterAcademicYear = calendar?.configured
    ? String(selectedAcademicYear ?? '')
    : academicYear;

  const filterTerm = calendar?.configured
    ? selectedTerm
    : term;

  useEffect(() => {
    let active = true;

    void fetchStudents()
      .then((data) => {
        if (active) setStudents(data);
      })
      .catch((err: unknown) => {
        if (active) {
          setError(
            err instanceof Error ? err.message : 'Could not load students.'
          );
        }
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (calendarLoading) return;

    if (calendarError) {
      const timer = window.setTimeout(() => {
        setPayments([]);
        setTotal(0);
        setTotalPages(0);
        setLoading(false);
      }, 0);

      return () => window.clearTimeout(timer);
    }

    let active = true;

    void fetchHistory(
      {
        ...appliedFilters,
        academicYear: filterAcademicYear,
        term: filterTerm,
      },
      page
    )
      .then((result) => {
        if (active) {
          setPayments(result.payments);
          setTotal(result.pagination.total);
          setTotalPages(result.pagination.totalPages);
          setError('');
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setPayments([]);
          setTotal(0);
          setTotalPages(0);
          setError(
            err instanceof Error
              ? err.message
              : 'Could not retrieve payment history.'
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [
    appliedFilters,
    page,
    filterAcademicYear,
    filterTerm,
    calendarLoading,
    calendarError,
  ]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setPage(1);
      setLoading(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, [filterAcademicYear, filterTerm]);

  function applyFilters(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setPage(1);
    setAppliedFilters({
      studentId,
      className,
      term: filterTerm,
      academicYear: filterAcademicYear,
    });
  }

  function clearFilters() {
    setStudentId('');
    setClassName('');

    if (!calendar?.configured) {
      setTerm('');
      setAcademicYear('');
    }

    setLoading(true);
    setPage(1);
    setAppliedFilters({
      studentId: '',
      className: '',
      term: filterTerm,
      academicYear: filterAcademicYear,
    });
  }

  const currentPageTotal = payments.reduce(
    (sum, payment) => sum + Number(payment.amount),
    0
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Fee Payment History
          </h1>
          <p className="mt-2 text-slate-500">
            Review recorded student payments, receipts and outstanding balances.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href="/dashboard/fees"
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-gray-50"
          >
            Record Payments
          </a>

          <a
            href="/dashboard/fees/assessments"
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-gray-50"
          >
            Manage Assessments
          </a>

          <a
            href="/dashboard"
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-gray-50"
          >
            Dashboard
          </a>
        </div>
      </div>

      {calendarError && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          The academic calendar could not be loaded. Payment history cannot be filtered reliably.
          {' '}{calendarError}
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

      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-lg font-bold text-slate-800">
          Filter Payment Records
        </h2>

        <form onSubmit={applyFilters} className="space-y-5">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <label htmlFor="historyStudent" className="mb-2 block text-sm font-semibold text-gray-700">
                Student
              </label>
              <select
                id="historyStudent"
                value={studentId}
                onChange={(event) => setStudentId(event.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-slate-800"
              >
                <option value="">All students</option>
                {students.map((student) => (
                  <option key={student.id} value={student.id}>
                    {student.firstName} {student.lastName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="historyClass" className="mb-2 block text-sm font-semibold text-gray-700">
                Historical Class
              </label>
              <select
                id="historyClass"
                value={className}
                onChange={(event) => setClassName(event.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-slate-800"
              >
                <option value="">All classes</option>
                {CLASSES.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="historyTerm" className="mb-2 block text-sm font-semibold text-gray-700">
                Term
              </label>
              <select
                id="historyTerm"
                value={filterTerm}
                disabled={Boolean(calendar?.configured)}
                onChange={(event) => setTerm(event.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-slate-800"
              >
                <option value="">All terms</option>
                {TERMS.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="historyYear" className="mb-2 block text-sm font-semibold text-gray-700">
                Academic Year
              </label>
              <input
                id="historyYear"
                type="number"
                min="2000"
                max="2100"
                step="1"
                value={filterAcademicYear}
                onChange={(event) => setAcademicYear(event.target.value)}
                disabled={Boolean(calendar?.configured)}
                placeholder="All years"
                className="w-full rounded-lg border border-gray-300 px-3 py-3 text-slate-800"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
            >
              Apply Filters
            </button>

            <button
              type="button"
              onClick={clearFilters}
              disabled={loading}
              className="rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-60"
            >
              Clear Filters
            </button>
          </div>
        </form>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Matching Payments</p>
          <p className="mt-2 text-2xl font-bold text-slate-800">
            {total.toLocaleString('en-UG')}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Payments on This Page</p>
          <p className="mt-2 text-2xl font-bold text-emerald-700">
            {formatCurrency(currentPageTotal)}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Current Page</p>
          <p className="mt-2 text-2xl font-bold text-slate-800">
            {totalPages === 0 ? 0 : page} / {totalPages}
          </p>
        </div>
      </section>

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-6 py-5">
          <h2 className="text-lg font-bold text-slate-800">
            Recorded Payments
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Historical class and assessment details are retained for each payment.
          </p>
        </div>

        {loading ? (
          <p className="p-10 text-center text-gray-500">
            Loading payment history...
          </p>
        ) : payments.length === 0 ? (
          <div className="p-10 text-center">
            <p className="font-semibold text-slate-700">
              No payment records found.
            </p>
            <p className="mt-2 text-sm text-gray-500">
              Try changing your filters or record a payment first.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-5 py-4">Date</th>
                  <th className="px-5 py-4">Receipt Number</th>
                  <th className="px-5 py-4">Student</th>
                  <th className="px-5 py-4">Assessment</th>
                  <th className="px-5 py-4 text-right">Amount Paid</th>
                  <th className="px-5 py-4 text-right">Total Fees</th>
                  <th className="px-5 py-4 text-right">Total Paid</th>
                  <th className="px-5 py-4 text-right">Balance / Credit</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {payments.map((payment) => {
                  const balance = Number(payment.balance.outstandingBalance);

                  return (
                    <tr key={payment.id} className="hover:bg-gray-50">
                      <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                        {formatDate(payment.date)}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 font-semibold text-slate-800">
                        {payment.receiptNumber}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4">
                        <p className="font-semibold text-slate-800">
                          {payment.student.firstName} {payment.student.lastName}
                        </p>
                        <p className="text-xs text-gray-500">
                          Student #{payment.student.id}
                        </p>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                        <p className="font-semibold text-slate-700">
                          {payment.assessment.class} - {payment.assessment.term}
                        </p>
                        <p className="text-xs text-gray-500">
                          {payment.assessment.academicYear}
                        </p>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-right font-semibold text-emerald-700">
                        {formatCurrency(payment.amount)}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-right text-gray-600">
                        {formatCurrency(payment.assessment.amountDue)}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-right text-gray-600">
                        {formatCurrency(payment.balance.amountPaid)}
                      </td>

                      <td className={`whitespace-nowrap px-5 py-4 text-right font-semibold ${balance < 0 ? 'text-emerald-700' : 'text-slate-800'}`}>
                        {formatCurrency(payment.balance.outstandingBalance)}
                        {balance < 0 && (
                          <span className="ml-1 text-xs">(Credit)</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 px-6 py-4">
          <p className="text-sm text-gray-500">
            Showing {payments.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1}
            {' '}to {Math.min(page * PAGE_SIZE, total)} of {total} payment records
          </p>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setLoading(true);
                setPage((current) => Math.max(1, current - 1));
              }}
              disabled={loading || page <= 1}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            <button
              type="button"
              onClick={() => {
                setLoading(true);
                setPage((current) => current + 1);
              }}
              disabled={loading || page >= totalPages}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </section>

      <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900">
        <strong>Balance calculation:</strong> Total paid and outstanding balance
        are calculated using all payments linked to the same student and
        historical fee assessment. They are not limited to the records visible
        on the current page. A negative balance represents account credit.
      </div>
    </div>
  );
}
