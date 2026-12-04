'use client';

import { useEffect, useState } from 'react';

interface ParentPayment {
  id: number;
  amount: string;
  date: string;
  receiptNumber: string;
}

interface ParentFee {
  assessmentId: number;
  class: string;
  term: string;
  academicYear: number;
  amountDue: string;
  amountPaid: string;
  outstandingBalance: string;
  payments: ParentPayment[];
}

interface ParentMark {
  id: number;
  subject: string;
  assessmentName: string;
  maxScore: number | null;
  term: string;
  academicYear: number;
  score: number;
  grade: string;
}

interface ParentChild {
  id: number;
  firstName: string;
  lastName: string;
  class: string;
  stream: string;
  isArchived: boolean;
  marks: ParentMark[];
  fees: ParentFee[];
  feeSummary: {
    totalDue: string;
    totalPaid: string;
    outstandingBalance: string;
  };
}

type ParentSection = 'children' | 'results' | 'fees' | 'payments';

function getParentSection(hash: string): ParentSection {
  switch (hash) {
    case '#results':
      return 'results';
    case '#fees':
      return 'fees';
    case '#payments':
      return 'payments';
    default:
      return 'children';
  }
}

function formatMoney(value: string): string {
  const amount = Number(value);

  return new Intl.NumberFormat('en-UG', {
    style: 'currency',
    currency: 'UGX',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(amount) ? amount : 0);
}

function formatDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return 'Invalid date';

  return new Intl.DateTimeFormat('en-UG', {
    dateStyle: 'medium',
    timeZone: 'Africa/Kampala',
  }).format(date);
}

export default function ParentDashboard() {
  const [children, setChildren] = useState<ParentChild[]>([]);
  const [selectedSection, setSelectedSection] =
    useState<ParentSection>('children');
  const [retryCount, setRetryCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const syncSection = () => {
      setSelectedSection(getParentSection(window.location.hash));
    };

    syncSection();
    window.addEventListener('hashchange', syncSection);

    return () => {
      window.removeEventListener('hashchange', syncSection);
    };
  }, []);

  // Scroll only after the selected dashboard section has been rendered.
  useEffect(() => {
    if (loading || error) return;

    const targetId = window.location.hash.slice(1);

    if (!targetId) return;

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [selectedSection, loading, error]);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    async function loadPortal() {
      setLoading(true);
      setError('');

      try {
        const response = await fetch('/api/parent/portal', {
          method: 'GET',
          cache: 'no-store',
          signal: controller.signal,
          headers: {
            Accept: 'application/json',
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'Unable to load parent portal.');
        }

        if (!cancelled) {
          setChildren(Array.isArray(data.children) ? data.children : []);
          setError('');
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Something went wrong while loading your information.'
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void loadPortal();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [retryCount]);

  if (loading) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <p className="text-slate-500">Loading your parent portal...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6">
        <h1 className="text-xl font-bold text-red-800">
          Unable to load parent portal
        </h1>
        <p className="mt-2 text-sm text-red-700">{error}</p>
        <button
          type="button"
          onClick={() => setRetryCount((count) => count + 1)}
          className="mt-4 rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800"
        >
          Retry
        </button>
      </div>
    );
  }

  if (children.length === 0) {
    return (
      <div id={selectedSection} className="space-y-6 scroll-mt-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Parent Dashboard
          </h1>
          <p className="mt-1 text-slate-500">
            View your children&apos;s academic progress and school fees.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h2 className="text-xl font-semibold text-slate-800">
            No students linked to your account
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-slate-600">
            No student records are currently associated with your parent
            account. Please contact the school administration to have your
            child&apos;s record linked.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-slate-800">Parent Dashboard</h1>
        <p className="mt-1 text-slate-500">
          Follow your children&apos;s academic progress, fee balances and
          payment history.
        </p>
      </header>

      {selectedSection === 'children' && (
        <section id="children" className="scroll-mt-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold text-slate-800">My Children</h2>
            <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-800">
              {children.length} {children.length === 1 ? 'Child' : 'Children'}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            {children.map((child) => (
              <article
                key={child.id}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-slate-800">
                      {child.firstName} {child.lastName}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {child.class} · {child.stream}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      child.isArchived
                        ? 'bg-slate-100 text-slate-600'
                        : 'bg-green-100 text-green-800'
                    }`}
                  >
                    {child.isArchived ? 'Archived' : 'Active'}
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-lg bg-slate-50 p-3">
                    <p className="text-xs text-slate-500">Total Assessed</p>
                    <p className="mt-1 break-words font-bold text-slate-800">
                      {formatMoney(child.feeSummary.totalDue)}
                    </p>
                  </div>

                  <div className="rounded-lg bg-green-50 p-3">
                    <p className="text-xs text-green-700">Total Paid</p>
                    <p className="mt-1 break-words font-bold text-green-800">
                      {formatMoney(child.feeSummary.totalPaid)}
                    </p>
                  </div>

                  <div className="rounded-lg bg-amber-50 p-3">
                    <p className="text-xs text-amber-700">
                      Outstanding / Credit
                    </p>
                    <p className="mt-1 break-words font-bold text-amber-800">
                      {formatMoney(child.feeSummary.outstandingBalance)}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {selectedSection === 'results' && (
        <section id="results" className="scroll-mt-6 space-y-4">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Academic Results
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Assessment results recorded for your linked children.
            </p>
          </div>

          {children.map((child) => (
            <div
              key={child.id}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="border-b border-slate-200 bg-slate-50 px-4 py-3">
                <h3 className="font-semibold text-slate-800">
                  {child.firstName} {child.lastName}
                  <span className="ml-2 text-sm font-normal text-slate-500">
                    ({child.class} · {child.stream})
                  </span>
                </h3>
              </div>

              {child.marks.length === 0 ? (
                <p className="p-5 text-sm text-slate-500">
                  No academic results have been recorded.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[680px] text-left text-sm">
                    <thead className="bg-white text-xs uppercase text-slate-500">
                      <tr>
                        <th className="px-4 py-3">Year</th>
                        <th className="px-4 py-3">Term</th>
                        <th className="px-4 py-3">Subject</th>
                        <th className="px-4 py-3">Assessment</th>
                        <th className="px-4 py-3">Score</th>
                        <th className="px-4 py-3">Grade</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {child.marks.map((mark) => (
                        <tr key={mark.id}>
                          <td className="px-4 py-3">{mark.academicYear}</td>
                          <td className="px-4 py-3">{mark.term}</td>
                          <td className="px-4 py-3 font-medium text-slate-800">
                            {mark.subject}
                          </td>
                          <td className="px-4 py-3">{mark.assessmentName}</td>
                          <td className="px-4 py-3">
                            {mark.score}
                            {mark.maxScore !== null
                              ? ` / ${mark.maxScore}`
                              : ''}
                          </td>
                          <td className="px-4 py-3 font-semibold">
                            {mark.grade}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
        </section>
      )}

      {selectedSection === 'fees' && (
        <section id="fees" className="scroll-mt-6 space-y-4">
          <h2 className="text-xl font-bold text-slate-800">
            Fee Assessments and Balances
          </h2>

          {children.map((child) => (
            <div
              key={child.id}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="border-b border-slate-200 bg-slate-50 px-4 py-3">
                <h3 className="font-semibold text-slate-800">
                  {child.firstName} {child.lastName}
                </h3>
              </div>

              {child.fees.length === 0 ? (
                <p className="p-5 text-sm text-slate-500">
                  No fee assessments are currently available for this
                  student&apos;s class.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[650px] text-left text-sm">
                    <thead className="bg-white text-xs uppercase text-slate-500">
                      <tr>
                        <th className="px-4 py-3">Academic Year</th>
                        <th className="px-4 py-3">Term</th>
                        <th className="px-4 py-3">Assessed</th>
                        <th className="px-4 py-3">Paid</th>
                        <th className="px-4 py-3">Balance / Credit</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {child.fees.map((fee) => (
                        <tr key={fee.assessmentId}>
                          <td className="px-4 py-3">{fee.academicYear}</td>
                          <td className="px-4 py-3">{fee.term}</td>
                          <td className="px-4 py-3">
                            {formatMoney(fee.amountDue)}
                          </td>
                          <td className="px-4 py-3">
                            {formatMoney(fee.amountPaid)}
                          </td>
                          <td className="px-4 py-3 font-semibold">
                            {formatMoney(fee.outstandingBalance)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
        </section>
      )}

      {selectedSection === 'payments' && (
        <section id="payments" className="scroll-mt-6 space-y-4">
          <h2 className="text-xl font-bold text-slate-800">Payment History</h2>

          {children.map((child) => {
            const payments = child.fees
              .flatMap((fee) =>
                fee.payments.map((payment) => ({
                  ...payment,
                  term: fee.term,
                  academicYear: fee.academicYear,
                }))
              )
              .sort(
                (a, b) =>
                  new Date(b.date).getTime() - new Date(a.date).getTime()
              );

            return (
              <div
                key={child.id}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
              >
                <div className="border-b border-slate-200 bg-slate-50 px-4 py-3">
                  <h3 className="font-semibold text-slate-800">
                    {child.firstName} {child.lastName}
                  </h3>
                </div>

                {payments.length === 0 ? (
                  <p className="p-5 text-sm text-slate-500">
                    No fee payments have been recorded.
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[600px] text-left text-sm">
                      <thead className="bg-white text-xs uppercase text-slate-500">
                        <tr>
                          <th className="px-4 py-3">Date</th>
                          <th className="px-4 py-3">Receipt Number</th>
                          <th className="px-4 py-3">Term</th>
                          <th className="px-4 py-3">Academic Year</th>
                          <th className="px-4 py-3">Amount</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {payments.map((payment) => (
                          <tr key={payment.id}>
                            <td className="px-4 py-3">
                              {formatDate(payment.date)}
                            </td>
                            <td className="px-4 py-3 font-medium">
                              {payment.receiptNumber}
                            </td>
                            <td className="px-4 py-3">{payment.term}</td>
                            <td className="px-4 py-3">
                              {payment.academicYear}
                            </td>
                            <td className="px-4 py-3 font-semibold">
                              {formatMoney(payment.amount)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      )}
    </div>
  );
}

