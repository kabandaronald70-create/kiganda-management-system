'use client';

import { FormEvent, useEffect, useState } from 'react';
import { useAcademicPeriod } from '@/components/AcademicPeriodProvider';

interface Student {
  id: number;
  firstName: string;
  lastName: string;
  class: string;
}

interface Assessment {
  id: number;
  class: string;
  term: string;
  academicYear: number;
  amountDue: string;
  paymentCount: number;
}

interface Balance {
  assessment: {
    id: number;
    class: string;
    term: string;
    academicYear: number;
    amountDue: string;
  };
  amountPaid: string;
  outstandingBalance: string;
}

interface ReferenceData {
  students: Student[];
  assessments: Assessment[];
}

const TERMS = ['Term 1', 'Term 2', 'Term 3'];

const MAX_PAYMENT_AMOUNT = 9999999999.99;

function formatCurrency(amount: string | number) {
  return `UGX ${Number(amount).toLocaleString('en-UG', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function getTodayDate() {
  const today = new Date();
  const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  );

  return localDate.toISOString().slice(0, 10);
}

async function fetchReferenceData(): Promise<ReferenceData> {
  const [studentsResponse, assessmentsResponse] = await Promise.all([
    fetch('/api/fees/students', {
      method: 'GET',
      cache: 'no-store',
    }),
    fetch('/api/fees/assessments', {
      method: 'GET',
      cache: 'no-store',
    }),
  ]);

  const [studentsResult, assessmentsResult] = await Promise.all([
    studentsResponse.json(),
    assessmentsResponse.json(),
  ]);

  if (!studentsResponse.ok) {
    throw new Error(
      studentsResult.error || 'Could not retrieve students.'
    );
  }

  if (!assessmentsResponse.ok) {
    throw new Error(
      assessmentsResult.error || 'Could not retrieve fee assessments.'
    );
  }

  return {
    students: studentsResult.students ?? [],
    assessments: assessmentsResult.assessments ?? [],
  };
}

export default function FeePaymentPage() {
  const {
    calendar,
    loading: calendarLoading,
    error: calendarError,
    selectedAcademicYear,
    selectedTerm,
  } = useAcademicPeriod();

  const [students, setStudents] = useState<Student[]>([]);
  const [assessments, setAssessments] = useState<Assessment[]>([]);

  const [studentId, setStudentId] = useState('');
  const [term, setTerm] = useState('Term 1');
  const [academicYear, setAcademicYear] = useState(
    String(new Date().getFullYear())
  );
  const [amount, setAmount] = useState('');
  const [receiptNumber, setReceiptNumber] = useState('');
  const [paymentDate, setPaymentDate] = useState(getTodayDate());

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [paymentBalance, setPaymentBalance] = useState<Balance | null>(null);

  const activeAcademicYear = calendar?.currentAcademicYear?.year ?? null;
  const activeTerm = calendar?.activeTerm?.name ?? '';

  const paymentAcademicYear = calendar?.configured
    ? String(activeAcademicYear ?? '')
    : academicYear;

  const paymentTerm = calendar?.configured ? activeTerm : term;

  const canRecordPayment =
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

  useEffect(() => {
    let isActive = true;

    void fetchReferenceData()
      .then((data) => {
        if (isActive) {
          setStudents(data.students);
          setAssessments(data.assessments);
        }
      })
      .catch((err: unknown) => {
        if (isActive) {
          setError(
            err instanceof Error
              ? err.message
              : 'Could not load fee payment information.'
          );
        }
      })
      .finally(() => {
        if (isActive) {
          setLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  async function refreshReferenceData() {
    setLoading(true);
    setError('');

    try {
      const data = await fetchReferenceData();

      setStudents(data.students);
      setAssessments(data.assessments);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not refresh fee payment information.'
      );
    } finally {
      setLoading(false);
    }
  }

  const selectedStudent = students.find(
    (student) => String(student.id) === studentId
  );

  const selectedAssessment = selectedStudent
    ? assessments.find(
        (assessment) =>
          assessment.class === selectedStudent.class &&
          assessment.term === paymentTerm &&
          assessment.academicYear === Number(paymentAcademicYear)
      )
    : undefined;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError('');
    setSuccess('');
    setPaymentBalance(null);

    if (!canRecordPayment) {
      setError(
        'Payments can only be recorded in the currently active academic year and term.'
      );
      return;
    }

    if (!selectedStudent) {
      setError('Please select a student.');
      return;
    }

    if (!selectedAssessment) {
      setError('No fee assessment exists for the selected student, term and academic year.');
      return;
    }

    const numericAmount = Number(amount);
    const normalizedAmount = amount.trim();

    if (
      !Number.isFinite(numericAmount) ||
      numericAmount <= 0 ||
      numericAmount > MAX_PAYMENT_AMOUNT ||
      !/^(?:0|[1-9]\d*)(?:\.\d{1,2})?$/.test(normalizedAmount)
    ) {
      setError('Enter a valid payment amount with no more than two decimal places.');
      return;
    }

    if (!receiptNumber.trim() || receiptNumber.trim().length > 100) {
      setError('Enter a valid receipt number of no more than 100 characters.');
      return;
    }

    if (!paymentDate) {
      setError('Please select the payment date.');
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch('/api/fees', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          student_id: selectedStudent.id,
          amount: numericAmount,
          receipt_number: receiptNumber.trim(),
          term: paymentTerm,
          academic_year: Number(paymentAcademicYear),
          date: paymentDate,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Could not record the payment.');
      }

      setPaymentBalance(result.balance);

      setSuccess(
        result.idempotentReplay
          ? 'This payment was already recorded. No duplicate payment was created.'
          : 'Fee payment recorded successfully.'
      );

      setAmount('');
      setReceiptNumber('');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred while recording the payment.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Fee Payments
          </h1>
          <p className="mt-2 text-slate-500">
            Record student payments and track outstanding fee balances.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href="/dashboard/fees/history"
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-gray-50"
          >
            Payment History
          </a>

          <a
            href="/dashboard/fees/assessments"
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-gray-50"
          >
            Manage Assessments
          </a>

          <a
            href="/dashboard"
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-gray-50"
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
          The academic calendar could not be verified. Payment recording is disabled.
          {' '}{calendarError}
        </div>
      )}

      {!calendarError && calendar?.configured && !canRecordPayment && (
        <div
          role="status"
          className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
        >
          You are viewing a historical year or a non-active term.
          New payments can only be recorded in the currently active academic year and term.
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

      {paymentBalance && (
        <section className="rounded-xl border border-emerald-200 bg-emerald-50 p-6">
          <h2 className="text-xl font-bold text-emerald-900">
            Payment Balance
          </h2>

          <p className="mt-1 text-sm text-emerald-800">
            {paymentBalance.assessment.class} Ã¢â‚¬â€{' '}
            {paymentBalance.assessment.term},{' '}
            {paymentBalance.assessment.academicYear}
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <div className="rounded-lg bg-white p-4">
              <p className="text-sm text-gray-500">Total Fees</p>
              <p className="mt-2 text-xl font-bold text-slate-800">
                {formatCurrency(paymentBalance.assessment.amountDue)}
              </p>
            </div>

            <div className="rounded-lg bg-white p-4">
              <p className="text-sm text-gray-500">Total Paid</p>
              <p className="mt-2 text-xl font-bold text-emerald-700">
                {formatCurrency(paymentBalance.amountPaid)}
              </p>
            </div>

            <div className="rounded-lg bg-white p-4">
              <p className="text-sm text-gray-500">
                Outstanding Balance / Credit
              </p>
              <p className="mt-2 text-xl font-bold text-slate-800">
                {formatCurrency(paymentBalance.outstandingBalance)}
              </p>
            </div>
          </div>

          {Number(paymentBalance.outstandingBalance) < 0 && (
            <p className="mt-4 text-sm font-medium text-emerald-800">
              The student has an account credit because payments exceed the assessed fees.
            </p>
          )}
        </section>
      )}

      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-slate-800">
            Record a Payment
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Select a student and the applicable fee assessment before recording payment.
          </p>
        </div>

        {loading ? (
          <p className="py-8 text-center text-gray-500">
            Loading students and fee assessments...
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label
                  htmlFor="student"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Student
                </label>

                <select
                  id="student"
                  value={studentId}
                  onChange={(event) => {
                    setStudentId(event.target.value);
                    setPaymentBalance(null);
                  }}
                  required
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="">Select a student</option>

                  {students.map((student) => (
                    <option key={student.id} value={student.id}>
                      {student.firstName} {student.lastName} Ã¢â‚¬â€ {student.class}
                    </option>
                  ))}
                </select>

                {students.length === 0 && (
                  <p className="mt-2 text-sm text-amber-700">
                    No active students are currently available.
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="studentClass"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Student Class
                </label>

                <input
                  id="studentClass"
                  value={selectedStudent?.class ?? ''}
                  readOnly
                  placeholder="Automatically selected"
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-slate-700"
                />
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
                  value={paymentTerm}
                  onChange={(event) => {
                    setTerm(event.target.value);
                    setPaymentBalance(null);
                  }}
                  disabled={Boolean(calendar?.configured)}
                  required
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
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
                  value={paymentAcademicYear}
                  onChange={(event) => {
                    setAcademicYear(event.target.value);
                    setPaymentBalance(null);
                  }}
                  disabled={Boolean(calendar?.configured)}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            {selectedStudent && (
              <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
                {selectedAssessment ? (
                  <>
                    <p className="text-sm font-semibold text-blue-900">
                      Matching Fee Assessment Found
                    </p>
                    <p className="mt-2 text-sm text-blue-800">
                      Total assessed fees:{' '}
                      <strong>
                        {formatCurrency(selectedAssessment.amountDue)}
                      </strong>
                    </p>
                    <p className="mt-1 text-xs text-blue-700">
                      {selectedAssessment.paymentCount} payment(s) have been recorded against this class assessment.
                    </p>
                  </>
                ) : (
                  <p className="text-sm text-amber-800">
                    No assessment exists for this student&apos;s class, selected term and academic year. Create the assessment before recording a payment.
                  </p>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label
                  htmlFor="amount"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Amount Paid (UGX)
                </label>

                <input
                  id="amount"
                  type="number"
                  min="0.01"
                  max="9999999999.99"
                  step="0.01"
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  placeholder="e.g. 150000"
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="receiptNumber"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Receipt Number
                </label>

                <input
                  id="receiptNumber"
                  type="text"
                  maxLength={100}
                  value={receiptNumber}
                  onChange={(event) => setReceiptNumber(event.target.value)}
                  placeholder="Enter unique receipt number"
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="paymentDate"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Payment Date
                </label>

                <input
                  id="paymentDate"
                  type="date"
                  value={paymentDate}
                  onChange={(event) => setPaymentDate(event.target.value)}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-gray-100 pt-5">
              <button
                type="submit"
                disabled={
                  submitting ||
                  !selectedStudent ||
                  !selectedAssessment ||
                  students.length === 0 ||
                  !canRecordPayment
                }
                className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? 'Recording Payment...' : 'Record Payment'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setAmount('');
                  setReceiptNumber('');
                  setError('');
                  setSuccess('');
                  setPaymentBalance(null);
                }}
                disabled={submitting}
                className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-60"
              >
                Clear Payment Form
              </button>

              <button
                type="button"
                onClick={() => void refreshReferenceData()}
                disabled={loading || submitting}
                className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-60"
              >
                Refresh Students and Assessments
              </button>
            </div>
          </form>
        )}
      </section>

      <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
        <strong>Important:</strong> Each payment must have a unique receipt number.
        Partial payments are supported. Outstanding balances are calculated
        from the assessment and recorded payments; they are not stored separately.
        Payments exceeding the assessed amount are currently permitted and appear
        as account credit.
      </div>
    </div>
  );
}
