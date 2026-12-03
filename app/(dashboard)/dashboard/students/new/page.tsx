'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

interface ParentOption {
  id: number;
  email: string;
}

export default function AddStudentPage() {
  const router = useRouter();

  const [parents, setParents] = useState<ParentOption[]>([]);
  const [guardianId, setGuardianId] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingParents, setIsLoadingParents] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadParents() {
      try {
        const response = await fetch('/api/parents', {
          cache: 'no-store',
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || 'Unable to load parent accounts.');
        }

        if (active) {
          setParents(result.parents ?? []);
        }
      } catch (err: unknown) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load parent accounts.'
          );
        }
      } finally {
        if (active) {
          setIsLoadingParents(false);
        }
      }
    }

    void loadParents();

    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    if (!guardianId) {
      setError('Select the parent or guardian responsible for this student.');
      setIsLoading(false);
      return;
    }

    const formData = new FormData(e.currentTarget);

    const data = {
      firstName: formData.get('firstName'),
      lastName: formData.get('lastName'),
      class: formData.get('class'),
      stream: formData.get('stream'),
      guardianId: Number(guardianId),
    };

    try {
      const response = await fetch('/api/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to create student.');
      }

      router.push('/dashboard?success=true');
      router.refresh();
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to create student. Please try again.'
      );
      setIsLoading(false);
    }
  };

  return (
    <div className="mx-auto mt-6 w-full max-w-2xl rounded-lg bg-white p-4 shadow sm:mt-10 sm:p-6">
      <h1 className="mb-2 text-2xl font-bold text-slate-800">
        Add New Student
      </h1>

      <p className="mb-6 text-sm text-slate-500">
        Enter the student details and link the student to their registered
        parent account.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="firstName"
              className="mb-1 block text-sm font-medium"
            >
              First Name
            </label>
            <input
              id="firstName"
              type="text"
              name="firstName"
              maxLength={100}
              required
              className="w-full rounded border p-2"
            />
          </div>

          <div>
            <label
              htmlFor="lastName"
              className="mb-1 block text-sm font-medium"
            >
              Last Name
            </label>
            <input
              id="lastName"
              type="text"
              name="lastName"
              maxLength={100}
              required
              className="w-full rounded border p-2"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="class"
              className="mb-1 block text-sm font-medium"
            >
              Class
            </label>
            <select
              id="class"
              name="class"
              required
              className="w-full rounded border p-2"
              defaultValue="S1"
            >
              {['S1', 'S2', 'S3', 'S4', 'S5', 'S6'].map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="stream"
              className="mb-1 block text-sm font-medium"
            >
              Stream
            </label>
            <input
              id="stream"
              type="text"
              name="stream"
              maxLength={50}
              required
              className="w-full rounded border p-2"
              placeholder="e.g. A, B, Science"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="guardianId"
            className="mb-1 block text-sm font-medium"
          >
            Parent / Guardian
          </label>

          <select
            id="guardianId"
            name="guardianId"
            required
            value={guardianId}
            onChange={(event) => setGuardianId(event.target.value)}
            disabled={isLoadingParents || parents.length === 0}
            className="w-full rounded border p-2 disabled:bg-slate-100"
          >
            <option value="">
              {isLoadingParents
                ? 'Loading parent accounts...'
                : parents.length === 0
                  ? 'No registered parent accounts available'
                  : 'Select a parent or guardian'}
            </option>

            {parents.map((parent) => (
              <option key={parent.id} value={parent.id}>
                {parent.email}
              </option>
            ))}
          </select>

          <p className="mt-1 text-xs text-slate-500">
            Only registered parent accounts can be linked to a student.
          </p>

          {!isLoadingParents && parents.length === 0 && (
            <p className="mt-2 text-sm text-amber-700">
              Register a parent account before adding this student.
            </p>
          )}
        </div>

        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}

        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <button
            type="submit"
            disabled={
              isLoading ||
              isLoadingParents ||
              parents.length === 0 ||
              !guardianId
            }
            className="rounded bg-blue-600 px-6 py-2 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLoading ? 'Saving...' : 'Save Student'}
          </button>

          <button
            type="button"
            onClick={() => router.push('/dashboard')}
            className="rounded border px-6 py-2 font-semibold hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
