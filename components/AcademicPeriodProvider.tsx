'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

interface AcademicTermOption {
  id: number;
  termNumber: number;
  startDate: string;
  endDate: string;
  isActive: boolean;
}

interface AcademicYearOption {
  id: number;
  year: number;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  isClosed: boolean;
  terms: AcademicTermOption[];
}

interface AcademicCalendarResponse {
  configured: boolean;
  academicYears: AcademicYearOption[];
  currentAcademicYear: {
    id: number;
    year: number;
  } | null;
  activeTerm: {
    id: number;
    termNumber: number;
    name: string;
    startDate: string;
    endDate: string;
  } | null;
}

interface AcademicPeriodContextValue {
  calendar: AcademicCalendarResponse | null;
  loading: boolean;
  error: string;
  selectedAcademicYear: number | null;
  selectedTerm: string;
  selectedYear: AcademicYearOption | null;
  isActivePeriod: boolean;
  setSelectedAcademicYear: (year: number | null) => void;
  setSelectedTerm: (term: string) => void;
  refreshCalendar: () => Promise<void>;
}

const AcademicPeriodContext =
  createContext<AcademicPeriodContextValue | undefined>(undefined);

const STORAGE_YEAR_KEY = 'kiganda-selected-academic-year';
const STORAGE_TERM_KEY = 'kiganda-selected-academic-term';

const VALID_TERMS = ['', 'Term 1', 'Term 2', 'Term 3'];

export function AcademicPeriodProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [calendar, setCalendar] =
    useState<AcademicCalendarResponse | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedAcademicYear, setSelectedAcademicYearState] =
    useState<number | null>(null);
  const [selectedTerm, setSelectedTermState] = useState('');

  const refreshCalendar = useCallback(async () => {
    await Promise.resolve();
    setLoading(true);

    try {
      const response = await fetch('/api/academic-calendar/context', {
        cache: 'no-store',
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || 'Could not retrieve the academic calendar.'
        );
      }

      const data = result as AcademicCalendarResponse;

      setCalendar(data);
      setError('');

      if (data.configured) {
        const storedYear = window.localStorage.getItem(STORAGE_YEAR_KEY);
        const storedTerm = window.localStorage.getItem(STORAGE_TERM_KEY);

        const storedYearNumber = storedYear ? Number(storedYear) : null;

        const storedYearExists =
          storedYearNumber !== null &&
          data.academicYears.some(
            (year) => year.year === storedYearNumber
          );

        const defaultYear =
          data.currentAcademicYear?.year ??
          data.academicYears[0]?.year ??
          null;

        setSelectedAcademicYearState(
          storedYearExists ? storedYearNumber : defaultYear
        );

        setSelectedTermState(
          storedTerm && VALID_TERMS.includes(storedTerm)
            ? storedTerm
            : ''
        );
      } else {
        setSelectedAcademicYearState(null);
        setSelectedTermState('');
      }
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not retrieve the academic calendar.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void refreshCalendar();
    }, 0);

    return () => window.clearTimeout(timer);
  }, [refreshCalendar]);

  useEffect(() => {
    if (!calendar?.configured || selectedAcademicYear === null) {
      return;
    }

    window.localStorage.setItem(
      STORAGE_YEAR_KEY,
      String(selectedAcademicYear)
    );
  }, [calendar, selectedAcademicYear]);

  useEffect(() => {
    if (!calendar?.configured) {
      return;
    }

    window.localStorage.setItem(STORAGE_TERM_KEY, selectedTerm);
  }, [calendar, selectedTerm]);

  const setSelectedAcademicYear = useCallback(
    (year: number | null) => {
      setSelectedAcademicYearState(year);
    },
    []
  );

  const setSelectedTerm = useCallback((term: string) => {
    if (VALID_TERMS.includes(term)) {
      setSelectedTermState(term);
    }
  }, []);

  const selectedYear = useMemo(
    () =>
      calendar?.academicYears.find(
        (year) => year.year === selectedAcademicYear
      ) ?? null,
    [calendar, selectedAcademicYear]
  );

  const isActivePeriod =
    Boolean(
      selectedYear?.isCurrent &&
      calendar?.activeTerm &&
      (!selectedTerm ||
        selectedTerm === calendar.activeTerm.name)
    );

  const value = useMemo<AcademicPeriodContextValue>(
    () => ({
      calendar,
      loading,
      error,
      selectedAcademicYear,
      selectedTerm,
      selectedYear,
      isActivePeriod,
      setSelectedAcademicYear,
      setSelectedTerm,
      refreshCalendar,
    }),
    [
      calendar,
      loading,
      error,
      selectedAcademicYear,
      selectedTerm,
      selectedYear,
      isActivePeriod,
      setSelectedAcademicYear,
      setSelectedTerm,
      refreshCalendar,
    ]
  );

  return (
    <AcademicPeriodContext.Provider value={value}>
      {children}
    </AcademicPeriodContext.Provider>
  );
}

export function useAcademicPeriod() {
  const context = useContext(AcademicPeriodContext);

  if (!context) {
    throw new Error(
      'useAcademicPeriod must be used inside AcademicPeriodProvider.'
    );
  }

  return context;
}

export function AcademicPeriodSelector() {
  const {
    calendar,
    loading,
    error,
    selectedAcademicYear,
    selectedTerm,
    setSelectedAcademicYear,
    setSelectedTerm,
  } = useAcademicPeriod();

  if (loading) {
    return (
      <div className="mb-6 rounded-xl border border-gray-200 bg-white p-4 text-sm text-gray-500">
        Loading academic calendar...
      </div>
    );
  }

  if (error) {
    return (
      <div
        role="alert"
        className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
      >
        {error}
      </div>
    );
  }

  if (!calendar?.configured) {
    return null;
  }

  return (
    <section className="mb-6 rounded-xl border border-blue-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-end gap-4">
        <div className="min-w-48 flex-1">
          <label
            htmlFor="globalAcademicYear"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Academic Year
          </label>

          <select
            id="globalAcademicYear"
            value={selectedAcademicYear ?? ''}
            onChange={(event) =>
              setSelectedAcademicYear(
                event.target.value ? Number(event.target.value) : null
              )
            }
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-slate-800"
          >
            {calendar.academicYears.map((year) => (
              <option key={year.id} value={year.year}>
                {year.year}
                {year.isCurrent
                  ? ' (Current)'
                  : year.isClosed
                    ? ' (Closed)'
                    : ' (Draft)'}
              </option>
            ))}
          </select>
        </div>

        <div className="min-w-40 flex-1">
          <label
            htmlFor="globalAcademicTerm"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Term
          </label>

          <select
            id="globalAcademicTerm"
            value={selectedTerm}
            onChange={(event) => setSelectedTerm(event.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-slate-800"
          >
            <option value="">All Terms</option>
            <option value="Term 1">Term 1</option>
            <option value="Term 2">Term 2</option>
            <option value="Term 3">Term 3</option>
          </select>
        </div>

        <div className="pb-2 text-xs text-slate-500">
          Viewing period only. This does not change the active school period.
        </div>
      </div>
    </section>
  );
}


