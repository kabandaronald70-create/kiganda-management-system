'use client';

import { useCallback, useEffect, useState } from 'react';
import { useAcademicPeriod } from '@/components/AcademicPeriodProvider';

interface ClassStream {
  class: string;
  stream: string;
}

interface AttendanceStudent {
  id: number;
  firstName: string;
  lastName: string;
  attendanceId: number | null;
  status: string | null;
  recordedById: number | null;
  termCounts: Record<AttendanceStatus, number>;
}

type AttendanceStatus = 'Present' | 'Absent' | 'Late' | 'Excused';

interface AttendanceResponse {
  date: string;
  class: string;
  stream: string;
  statuses: string[];
  students: AttendanceStudent[];
  statusCounts: {
    Present: number;
    Absent: number;
    Late: number;
    Excused: number;
  };
  summary: {
    totalStudents: number;
    recorded: number;
    notRecorded: number;
  };
  permissions: {
    canView: boolean;
    canRecord: boolean;
    canUpdate: boolean;
  };
}

interface AttendanceManagerProps {
  role: 'admin' | 'teacher';
  classStreams: ClassStream[];
  initialDate: string;
}

const STATUS_OPTIONS = ['Present', 'Absent', 'Late', 'Excused'];

const TERM_STATUS_CARDS: {
  status: AttendanceStatus;
  style: string;
}[] = [
  {
    status: 'Present',
    style: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  },
  { status: 'Absent', style: 'border-red-200 bg-red-50 text-red-800' },
  { status: 'Late', style: 'border-amber-200 bg-amber-50 text-amber-800' },
  { status: 'Excused', style: 'border-blue-200 bg-blue-50 text-blue-800' },
];

export default function AttendanceManager({
  role,
  classStreams,
  initialDate,
}: AttendanceManagerProps) {
  const [selectedGroup, setSelectedGroup] = useState(
    classStreams.length > 0
      ? `${classStreams[0].class}|${classStreams[0].stream}`
      : ''
  );
  const [selectedDate, setSelectedDate] = useState(initialDate);
  const [data, setData] = useState<AttendanceResponse | null>(null);
  const [statuses, setStatuses] = useState<Record<number, string>>({});
  const [loading, setLoading] = useState(false);
  const [savingStudent, setSavingStudent] = useState<number | null>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const {
    calendar,
    loading: calendarLoading,
    error: calendarError,
    selectedYear,
    selectedTerm,
  } = useAcademicPeriod();

  const selectedGroupDetails = classStreams.find(
    (group) =>
      `${group.class}|${group.stream}` === selectedGroup
  );

  const activeTermStart = calendar?.activeTerm?.startDate?.slice(0, 10);
  const activeTermEnd = calendar?.activeTerm?.endDate?.slice(0, 10);

  const selectedTermOption = selectedYear?.terms.find(
    (term) => `Term ${term.termNumber}` === selectedTerm
  );

  const selectedPeriodStart = calendar?.configured
    ? selectedTerm
      ? selectedTermOption?.startDate.slice(0, 10)
      : selectedYear?.startDate.slice(0, 10)
    : undefined;

  const selectedPeriodEnd = calendar?.configured
    ? selectedTerm
      ? selectedTermOption?.endDate.slice(0, 10)
      : selectedYear?.endDate.slice(0, 10)
    : undefined;

  const latestSelectableDate =
    selectedPeriodEnd && selectedPeriodEnd < initialDate
      ? selectedPeriodEnd
      : initialDate;

  const isDateWithinSelectedPeriod =
    !calendar?.configured ||
    Boolean(
      selectedPeriodStart &&
      selectedPeriodEnd &&
      selectedDate &&
      selectedDate >= selectedPeriodStart &&
      selectedDate <= selectedPeriodEnd &&
      selectedDate <= initialDate
    );

  // Keep the date inside the selected academic year or term.
  useEffect(() => {
    if (calendarLoading || calendarError || !calendar?.configured) {
      return;
    }

    const timer = window.setTimeout(() => {
      if (!selectedPeriodStart || !selectedPeriodEnd) {
        setSelectedDate('');
        return;
      }

      if (selectedPeriodStart > latestSelectableDate) {
        setSelectedDate('');
        return;
      }

      if (
        !selectedDate ||
        selectedDate < selectedPeriodStart ||
        selectedDate > latestSelectableDate
      ) {
        setSelectedDate(latestSelectableDate);
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, [
    calendarLoading,
    calendarError,
    calendar?.configured,
    selectedPeriodStart,
    selectedPeriodEnd,
    latestSelectableDate,
    selectedDate,
  ]);

  const isAttendanceEditable =
    role === 'teacher' &&
    !calendarLoading &&
    !calendarError &&
    (
      !calendar?.configured ||
      Boolean(
        calendar.currentAcademicYear &&
        calendar.activeTerm &&
        selectedDate &&
        activeTermStart &&
        activeTermEnd &&
        selectedDate >= activeTermStart &&
        selectedDate <= activeTermEnd
      )
    );

  const loadAttendance = useCallback(async () => {
    if (calendarLoading || calendarError) {
      setData(null);
      setLoading(false);
      return;
    }

    if (
      !selectedGroupDetails ||
      !selectedDate ||
      !isDateWithinSelectedPeriod
    ) {
      setData(null);
      setStatuses({});
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const params = new URLSearchParams({
        class: selectedGroupDetails.class,
        stream: selectedGroupDetails.stream,
        date: selectedDate,
      });

      const response = await fetch(
        `/api/teacher/attendance?${params.toString()}`,
        { cache: 'no-store' }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || 'Failed to retrieve attendance.'
        );
      }

      const attendanceData = result as AttendanceResponse;

      setData(attendanceData);

      const initialStatuses: Record<number, string> = {};

      for (const student of attendanceData.students) {
        initialStatuses[student.id] = student.status ?? '';
      }

      setStatuses(initialStatuses);
    } catch (err) {
      setData(null);
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to retrieve attendance.'
      );
    } finally {
      setLoading(false);
    }
  }, [
    selectedGroupDetails,
    selectedDate,
    calendarLoading,
    calendarError,
    isDateWithinSelectedPeriod,
  ]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadAttendance();
    }, 0);

    return () => {
      window.clearTimeout(timer);
    };
  }, [loadAttendance]);

  function updateStatus(studentId: number, status: string) {
    setStatuses((current) => ({
      ...current,
      [studentId]: status,
    }));
    setError('');
    setSuccess('');
  }

  async function saveStudentAttendance(student: AttendanceStudent) {
    if (!data || role !== 'teacher') {
      return;
    }

    if (calendarLoading || calendarError) {
      setError('Unable to verify the academic calendar. Please refresh and try again.');
      return;
    }

    const attendanceDate = data.date.slice(0, 10);

    if (
      calendar?.configured &&
      (
        !calendar.currentAcademicYear ||
        !calendar.activeTerm ||
        !calendar.activeTerm.startDate ||
        !calendar.activeTerm.endDate ||
        attendanceDate < calendar.activeTerm.startDate.slice(0, 10) ||
        attendanceDate > calendar.activeTerm.endDate.slice(0, 10)
      )
    ) {
      setError('This attendance date is outside the active academic term. Attendance is view-only.');
      return;
    }

    const status = statuses[student.id];

    if (!STATUS_OPTIONS.includes(status)) {
      setError(
        `Select a valid attendance status for ${student.firstName} ${student.lastName}.`
      );
      return;
    }

    setSavingStudent(student.id);
    setError('');
    setSuccess('');

    try {
      const response = await fetch('/api/teacher/attendance', {
        method: student.attendanceId ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          studentId: student.id,
          class: data.class,
          stream: data.stream,
          date: data.date,
          status,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || 'Failed to save attendance.'
        );
      }

      setSuccess(
        `${student.firstName} ${student.lastName}: ${result.message}`
      );

      await loadAttendance();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to save attendance.'
      );
    } finally {
      setSavingStudent(null);
    }
  }

  if (classStreams.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-8 text-center shadow-sm">
        <h2 className="text-lg font-semibold text-slate-800">
          No classes available
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          {role === 'teacher'
            ? 'Attendance will appear here after an administrator assigns you a class and stream.'
            : 'There are currently no active student class and stream groups.'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label
              htmlFor="attendance-group"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Class and Stream
            </label>

            <select
              id="attendance-group"
              value={selectedGroup}
              onChange={(event) => setSelectedGroup(event.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm text-gray-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              {classStreams.map((group) => (
                <option
                  key={`${group.class}-${group.stream}`}
                  value={`${group.class}|${group.stream}`}
                >
                  {group.class} - {group.stream}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="attendance-date"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Attendance Date
            </label>

            <input
              id="attendance-date"
              type="date"
              value={selectedDate}
              min={calendar?.configured ? selectedPeriodStart : undefined}
              max={calendar?.configured ? latestSelectableDate : initialDate}
              onChange={(event) => setSelectedDate(event.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm text-gray-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        <p className="mt-4 text-xs text-gray-500">
          {role === 'admin'
            ? 'Administrator access is view-only. Attendance cannot be recorded or modified.'
            : 'You can record and update attendance only for your assigned classes and streams.'}
        </p>
      </section>

      {calendarError && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          The academic calendar could not be verified. Attendance editing is disabled.
          {' '}{calendarError}
        </div>
      )}

      {!calendarError &&
        role === 'teacher' &&
        calendar?.configured &&
        !isAttendanceEditable && (
          <div
            role="status"
            className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
          >
            This attendance date is outside the active academic term.
            Historical attendance records can be viewed but cannot be created or modified.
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

      {loading ? (
        <div className="rounded-xl border border-gray-200 bg-white p-10 text-center text-sm text-gray-500">
          Loading attendance records...
        </div>
      ) : data ? (
        <>
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-gray-500">
                Total Students
              </p>
              <p className="mt-2 text-3xl font-bold text-slate-800">
                {data.summary.totalStudents}
              </p>
            </div>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
              <p className="text-sm font-medium text-emerald-700">
                Attendance Recorded
              </p>
              <p className="mt-2 text-3xl font-bold text-emerald-800">
                {data.summary.recorded}
              </p>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
              <p className="text-sm font-medium text-amber-700">
                Not Recorded
              </p>
              <p className="mt-2 text-3xl font-bold text-amber-800">
                {data.summary.notRecorded}
              </p>
            </div>
          </section>

          <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-5 py-4">
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  {data.class} - {data.stream} Attendance
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  {data.date}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2">
                {([
                  {
                    label: 'Present',
                    count: data.statusCounts.Present,
                    style: 'border-emerald-200 bg-emerald-50 text-emerald-800',
                  },
                  {
                    label: 'Absent',
                    count: data.statusCounts.Absent,
                    style: 'border-red-200 bg-red-50 text-red-800',
                  },
                  {
                    label: 'Late',
                    count: data.statusCounts.Late,
                    style: 'border-amber-200 bg-amber-50 text-amber-800',
                  },
                  {
                    label: 'Excused',
                    count: data.statusCounts.Excused,
                    style: 'border-blue-200 bg-blue-50 text-blue-800',
                  },
                ]).map((item) => (
                  <div
                    key={item.label}
                    className={`rounded-lg border px-3 py-2 text-center ${item.style}`}
                  >
                    <p className="text-lg font-bold leading-tight">
                      {item.count}
                    </p>
                    <p className="text-xs font-semibold">
                      {item.label}
                    </p>
                  </div>
                ))}

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    role === 'admin'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  {role === 'admin' ? 'View Only' : 'Teacher Access'}
                </span>
              </div>
            </div>

            {data.students.length === 0 ? (
              <div className="p-10 text-center text-sm text-gray-500">
                No active students were found in this class and stream.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-5 py-3 font-semibold text-gray-700">
                        #
                      </th>
                      <th className="px-5 py-3 font-semibold text-gray-700">
                        Student
                      </th>
                      <th className="px-5 py-3 font-semibold text-gray-700">
                        Attendance Status
                      </th>
                      {role === 'teacher' && (
                        <th className="px-5 py-3 font-semibold text-gray-700">
                          Action
                        </th>
                      )}
                      <th className="px-3 py-3 font-semibold text-gray-700">
                        Term to date
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100">
                    {data.students.map((student, index) => (
                      <tr
                        key={student.id}
                        className="hover:bg-gray-50"
                      >
                        <td className="px-5 py-4 text-gray-500">
                          {index + 1}
                        </td>

                        <td className="px-5 py-4 font-medium text-slate-800">
                          {student.firstName} {student.lastName}
                          <span className="mt-1 block text-xs text-gray-600">
                            Student ID: {student.id}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          {role === 'teacher' ? (
                            <select
                              aria-label={`Attendance status for ${student.firstName} ${student.lastName}`}
                              value={statuses[student.id] ?? ''}
                              onChange={(event) =>
                                updateStatus(student.id, event.target.value)
                              }
                              disabled={!isAttendanceEditable}
                              className="min-w-32 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 disabled:cursor-not-allowed disabled:bg-gray-100"
                            >
                              <option value="">Select status</option>
                              {STATUS_OPTIONS.map((status) => (
                                <option key={status} value={status}>
                                  {status}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <span
                              className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                                student.status === 'Present'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : student.status === 'Absent'
                                    ? 'bg-red-100 text-red-800'
                                    : student.status === 'Late'
                                      ? 'bg-amber-100 text-amber-800'
                                      : student.status === 'Excused'
                                        ? 'bg-blue-100 text-blue-800'
                                        : 'bg-gray-100 text-gray-600'
                              }`}
                            >
                              {student.status ?? 'Not recorded'}
                            </span>
                          )}
                        </td>

                        {role === 'teacher' && (
                          <td className="px-5 py-4">
                            <button
                              type="button"
                              onClick={() =>
                                void saveStudentAttendance(student)
                              }
                              disabled={
                                !isAttendanceEditable ||
                                savingStudent === student.id ||
                                !statuses[student.id]
                              }
                              className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              {savingStudent === student.id
                                ? 'Saving...'
                                : student.attendanceId
                                  ? 'Update'
                                  : 'Record'}
                            </button>
                          </td>
                        )}

                        <td className="px-3 py-3">
                          <div className="grid min-w-32 grid-cols-2 gap-1 sm:min-w-[17rem] sm:grid-cols-4">
                            {TERM_STATUS_CARDS.map((card) => (
                              <div
                                key={card.status}
                                className={`min-w-0 rounded-md border px-1.5 py-1 text-center ${card.style}`}
                              >
                                <span className="block text-xs font-bold leading-tight">
                                  {student.termCounts[card.status]}
                                </span>
                                <span className="block truncate text-[10px] font-medium">
                                  {card.status}
                                </span>
                              </div>
                            ))}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      ) : (
        <div className="rounded-xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
          Select a class and date to view attendance.
        </div>
      )}
    </div>
  );
}



