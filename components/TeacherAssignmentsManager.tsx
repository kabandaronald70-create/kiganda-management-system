'use client';

import { useCallback, useEffect, useState } from 'react';

interface Teacher {
  id: number;
  email: string;
}

interface AvailableClass {
  class: string;
  stream: string;
  activeStudentCount: number;
}

interface Assignment {
  id: number;
  teacherId: number;
  teacher: Teacher;
  class: string;
  stream: string;
  subject: string;
  activeStudentCount: number;
  assessmentCount: number;
  createdAt: string;
}

interface Props {
  teachers: Teacher[];
  availableClasses: AvailableClass[];
}

export default function TeacherAssignmentsManager({
  teachers,
  availableClasses,
}: Props) {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [teacherId, setTeacherId] = useState('');
  const [classKey, setClassKey] = useState('');
  const [subject, setSubject] = useState('');
  const [editingAssignment, setEditingAssignment] =
    useState<Assignment | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [deletingAssignmentId, setDeletingAssignmentId] =
    useState<number | null>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadAssignments = useCallback(async () => {
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('/api/teacher/assignments', {
        cache: 'no-store',
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to load teacher assignments.');
      }

      setAssignments(data.assignments ?? []);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to load teacher assignments.'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function fetchInitialAssignments() {
      try {
        const response = await fetch('/api/teacher/assignments', {
          cache: 'no-store',
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.error || 'Failed to load teacher assignments.'
          );
        }

        if (!cancelled) {
          setAssignments(data.assignments ?? []);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Failed to load teacher assignments.'
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void fetchInitialAssignments();

    return () => {
      cancelled = true;
    };
  }, []);

  const assignmentClasses =
    editingAssignment &&
    !availableClasses.some(
      (item) =>
        item.class === editingAssignment.class &&
        item.stream === editingAssignment.stream
    )
      ? [
          ...availableClasses,
          {
            class: editingAssignment.class,
            stream: editingAssignment.stream,
            activeStudentCount: editingAssignment.activeStudentCount,
          },
        ]
      : availableClasses;

  const selectedClass = assignmentClasses.find(
    (item) => `${item.class}|${item.stream}` === classKey
  );

  function startEditing(assignment: Assignment) {
    setEditingAssignment(assignment);
    setTeacherId(String(assignment.teacherId));
    setClassKey(`${assignment.class}|${assignment.stream}`);
    setSubject(assignment.subject);
    setError('');
    setSuccess('');
    document
      .getElementById('teacher-assignment-form')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function cancelEditing() {
    setEditingAssignment(null);
    setTeacherId('');
    setClassKey('');
    setSubject('');
    setError('');
  }

  async function deleteAssignment(assignment: Assignment) {
    if (assignment.assessmentCount > 0) {
      setError(
        'This assignment cannot be deleted because academic assessments use it.'
      );
      return;
    }

    if (
      !window.confirm(
        `Delete ${assignment.teacher.email}'s ${assignment.subject} assignment for ${assignment.class} - ${assignment.stream}?`
      )
    ) {
      return;
    }

    setDeletingAssignmentId(assignment.id);
    setError('');
    setSuccess('');

    try {
      const response = await fetch(
        `/api/teacher/assignments?id=${assignment.id}`,
        { method: 'DELETE' }
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to delete assignment.');
      }

      if (editingAssignment?.id === assignment.id) {
        cancelEditing();
      }

      setSuccess(data.message || 'Teacher assignment deleted successfully.');
      await loadAssignments();
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred while deleting the assignment.'
      );
    } finally {
      setDeletingAssignmentId(null);
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (!teacherId || !selectedClass || !subject.trim()) {
      setError('Complete all assignment fields before submitting.');
      return;
    }

    setIsSaving(true);

    try {
      const response = await fetch('/api/teacher/assignments', {
        method: editingAssignment ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...(editingAssignment ? { id: editingAssignment.id } : {}),
          teacherId: Number(teacherId),
          class: selectedClass.class,
          stream: selectedClass.stream,
          subject: subject.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create assignment.');
      }

      setSuccess(
        data.message ||
          `Assignment ${editingAssignment ? 'updated' : 'created'} successfully.`
      );
      setEditingAssignment(null);
      setTeacherId('');
      setClassKey('');
      setSubject('');

      await loadAssignments();
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to create teacher assignment.'
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="space-y-8">
      <section
        id="teacher-assignment-form"
        className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
      >
        <div className="mb-6">
          <h2 className="text-xl font-bold text-slate-800">
            {editingAssignment
              ? 'Edit Teacher Assignment'
              : 'Create Teacher Assignment'}
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Select a teacher and assign a subject to an available class
            and stream.
          </p>
        </div>

        {teachers.length === 0 && (
          <div className="mb-5 rounded-lg bg-amber-50 p-4 text-sm text-amber-800">
            No teacher accounts are currently available.
          </div>
        )}

        {assignmentClasses.length === 0 && (
          <div className="mb-5 rounded-lg bg-amber-50 p-4 text-sm text-amber-800">
            No classes with active students are available for assignment.
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label
                htmlFor="teacherId"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Teacher
              </label>

              <select
                id="teacherId"
                value={teacherId}
                onChange={(event) => setTeacherId(event.target.value)}
                required
                disabled={teachers.length === 0 || isSaving || deletingAssignmentId !== null}
                className="w-full rounded-lg border border-gray-300 bg-white p-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="">Select teacher</option>
                {teachers.map((teacher) => (
                  <option key={teacher.id} value={teacher.id}>
                    {teacher.email}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="classStream"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Class and Stream
              </label>

              <select
                id="classStream"
                value={classKey}
                onChange={(event) => setClassKey(event.target.value)}
                required
                disabled={assignmentClasses.length === 0 || isSaving || deletingAssignmentId !== null}
                className="w-full rounded-lg border border-gray-300 bg-white p-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="">Select class and stream</option>
                {assignmentClasses.map((item) => (
                  <option
                    key={`${item.class}|${item.stream}`}
                    value={`${item.class}|${item.stream}`}
                  >
                    {item.class} - {item.stream} ({item.activeStudentCount}{' '}
                    active students)
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="subject"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Subject
            </label>

            <input
              id="subject"
              type="text"
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              placeholder="e.g. Mathematics, English, Biology"
              maxLength={100}
              required
              disabled={isSaving || deletingAssignmentId !== null}
              className="w-full rounded-lg border border-gray-300 p-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {selectedClass && (
            <p className="text-sm text-gray-500">
              This assignment will cover {selectedClass.activeStudentCount}{' '}
              active students.
            </p>
          )}

          {error && (
            <div
              role="alert"
              className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {success && (
            <div
              role="status"
              className="rounded-lg bg-green-50 p-3 text-sm text-green-700"
            >
              {success}
            </div>
          )}

          <button
            type="submit"
            disabled={
              isSaving ||
              teachers.length === 0 ||
              assignmentClasses.length === 0 ||
              deletingAssignmentId !== null
            }
            className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSaving
              ? editingAssignment
                ? 'Saving Changes...'
                : 'Creating Assignment...'
              : editingAssignment
                ? 'Save Changes'
                : 'Create Assignment'}
          </button>
          {editingAssignment && (
            <button
              type="button"
              onClick={cancelEditing}
              disabled={isSaving}
              className="ml-3 rounded-lg border border-gray-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-gray-50 disabled:opacity-50"
            >
              Cancel Edit
            </button>
          )}
        </form>
      </section>

      <section className="space-y-4">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Existing Assignments
            </h2>
            <p className="text-sm text-gray-500">
              {assignments.length} teacher assignment
              {assignments.length === 1 ? '' : 's'} recorded.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void loadAssignments()}
            disabled={isLoading}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-gray-50 disabled:opacity-50"
          >
            {isLoading ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>

        {isLoading ? (
          <div className="rounded-lg border bg-white p-8 text-center text-gray-500">
            Loading teacher assignments...
          </div>
        ) : assignments.length === 0 ? (
          <div className="rounded-lg border border-dashed bg-white p-10 text-center">
            <h3 className="font-semibold text-slate-700">
              No teacher assignments yet
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Create the first assignment using the form above.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
            <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
              <thead className="bg-gray-50">
                <tr>
                  {[
                    'Teacher',
                    'Class',
                    'Stream',
                    'Subject',
                    'Active Students',
                    'Assessments',
                    'Actions',
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="px-5 py-3 font-semibold text-gray-700"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200">
                {assignments.map((assignment) => (
                  <tr key={assignment.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4 text-gray-700">
                      {assignment.teacher.email}
                    </td>
                    <td className="px-5 py-4 font-medium text-slate-800">
                      {assignment.class}
                    </td>
                    <td className="px-5 py-4 text-gray-700">
                      {assignment.stream}
                    </td>
                    <td className="px-5 py-4 text-gray-700">
                      {assignment.subject}
                    </td>
                    <td className="px-5 py-4 text-gray-700">
                      {assignment.activeStudentCount}
                    </td>
                    <td className="px-5 py-4 text-gray-700">
                      {assignment.assessmentCount}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => startEditing(assignment)}
                          disabled={isSaving || deletingAssignmentId !== null}
                          className="rounded-md border border-blue-200 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => void deleteAssignment(assignment)}
                          disabled={
                            assignment.assessmentCount > 0 ||
                            isSaving ||
                            deletingAssignmentId !== null
                          }
                          title={
                            assignment.assessmentCount > 0
                              ? 'Cannot delete an assignment used by academic assessments.'
                              : undefined
                          }
                          className="rounded-md border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {deletingAssignmentId === assignment.id
                            ? 'Deleting...'
                            : 'Delete'}
                        </button>
                        {assignment.assessmentCount > 0 && (
                          <span className="self-center text-xs text-gray-500">
                            Assessments linked
                          </span>
                        )}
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

