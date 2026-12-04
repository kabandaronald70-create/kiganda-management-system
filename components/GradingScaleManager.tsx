'use client';

import { useCallback, useEffect, useState } from 'react';

interface GradeBand {
  id?: number;
  grade: string;
  minimumPercent: string;
  maximumPercent: string;
  remark: string;
}

interface GradingScale {
  id: number;
  name: string;
  description: string | null;
  assessmentCount: number;
  gradeBands: GradeBand[];
}

const INITIAL_BANDS: GradeBand[] = [
  { grade: 'A', minimumPercent: '80', maximumPercent: '100', remark: 'Excellent' },
  { grade: 'B', minimumPercent: '70', maximumPercent: '79.99', remark: 'Very Good' },
  { grade: 'C', minimumPercent: '60', maximumPercent: '69.99', remark: 'Good' },
  { grade: 'D', minimumPercent: '50', maximumPercent: '59.99', remark: 'Pass' },
  { grade: 'E', minimumPercent: '0', maximumPercent: '49.99', remark: 'Needs Improvement' },
];

export default function GradingScaleManager() {
  const [scales, setScales] = useState<GradingScale[]>([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [bands, setBands] = useState<GradeBand[]>(INITIAL_BANDS);
  const [editingScale, setEditingScale] = useState<GradingScale | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingScaleId, setDeletingScaleId] = useState<number | null>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadScales = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/teacher/grading-scales', {
        cache: 'no-store',
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to load grading scales.');
      }

      setScales(data.gradingScales ?? []);
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : 'Failed to load grading scales.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function fetchInitialScales() {
      try {
        const response = await fetch('/api/teacher/grading-scales', {
          cache: 'no-store',
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'Failed to load grading scales.');
        }

        if (!cancelled) {
          setScales(data.gradingScales ?? []);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : 'Failed to load grading scales.'
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void fetchInitialScales();

    return () => {
      cancelled = true;
    };
  }, []);

  function updateBand(index: number, field: keyof GradeBand, value: string) {
    setBands((current) =>
      current.map((band, bandIndex) =>
        bandIndex === index ? { ...band, [field]: value } : band
      )
    );
  }

  function addBand() {
    setBands((current) => [
      ...current,
      {
        grade: '',
        minimumPercent: '',
        maximumPercent: '',
        remark: '',
      },
    ]);
  }

  function removeBand(index: number) {
    setBands((current) => current.filter((_, bandIndex) => bandIndex !== index));
  }

  function startEditing(scale: GradingScale) {
    setEditingScale(scale);
    setName(scale.name);
    setDescription(scale.description ?? '');
    setBands(
      scale.gradeBands.map((band) => ({
        ...band,
        minimumPercent: band.minimumPercent.replace(/\.?0+$/, ''),
        maximumPercent: band.maximumPercent.replace(/\.?0+$/, ''),
      }))
    );
    setError('');
    setSuccess('');
    document
      .getElementById('grading-scale-form')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function cancelEditing() {
    setEditingScale(null);
    setName('');
    setDescription('');
    setBands(INITIAL_BANDS.map((band) => ({ ...band })));
    setError('');
  }

  async function deleteScale(scale: GradingScale) {
    if (scale.assessmentCount > 0) {
      setError(
        'This grading scale cannot be deleted because academic assessments use it.'
      );
      return;
    }

    if (!window.confirm(`Delete the "${scale.name}" grading scale?`)) {
      return;
    }

    setDeletingScaleId(scale.id);
    setError('');
    setSuccess('');

    try {
      const response = await fetch(
        `/api/teacher/grading-scales?id=${scale.id}`,
        { method: 'DELETE' }
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to delete grading scale.');
      }

      if (editingScale?.id === scale.id) {
        cancelEditing();
      }

      setSuccess(data.message || 'Grading scale deleted successfully.');
      await loadScales();
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred while deleting the grading scale.'
      );
    } finally {
      setDeletingScaleId(null);
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (!name.trim()) {
      setError('Enter a grading scale name.');
      return;
    }

    if (bands.length < 2 || bands.length > 20) {
      setError('A grading scale must contain between 2 and 20 grade bands.');
      return;
    }

    const normalizedBands = bands.map((band) => ({
      grade: band.grade.trim(),
      minimumPercent: Number(band.minimumPercent),
      maximumPercent: Number(band.maximumPercent),
      remark: band.remark.trim(),
    }));

    if (
      normalizedBands.some(
        (band) =>
          !band.grade ||
          !band.remark ||
          !Number.isFinite(band.minimumPercent) ||
          !Number.isFinite(band.maximumPercent)
      )
    ) {
      setError('Complete every grade band before submitting.');
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch('/api/teacher/grading-scales', {
        method: editingScale ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...(editingScale ? { id: editingScale.id } : {}),
          name: name.trim(),
          description: description.trim(),
          gradeBands: normalizedBands,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create grading scale.');
      }

      setSuccess(
        data.message ||
          `Grading scale ${editingScale ? 'updated' : 'created'} successfully.`
      );
      setEditingScale(null);
      setName('');
      setDescription('');
      setBands(INITIAL_BANDS.map((band) => ({ ...band })));

      await loadScales();
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : 'Failed to create grading scale.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-8">
      <section
        id="grading-scale-form"
        className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
      >
        <div className="mb-6">
          <h2 className="text-xl font-bold text-slate-800">
            {editingScale ? 'Edit Grading Scale' : 'Create Grading Scale'}
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Define percentage ranges and remarks used to calculate academic grades.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label htmlFor="scaleName" className="mb-2 block text-sm font-semibold text-gray-700">
                Grading Scale Name
              </label>
              <input
                id="scaleName"
                value={name}
                onChange={(event) => setName(event.target.value)}
                maxLength={100}
                placeholder="e.g. O-Level Grading Scale"
                required
                disabled={submitting}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label htmlFor="scaleDescription" className="mb-2 block text-sm font-semibold text-gray-700">
                Description
              </label>
              <input
                id="scaleDescription"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                maxLength={500}
                placeholder="Optional description"
                disabled={submitting}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-bold text-slate-800">Grade Bands</h3>
              <button
                type="button"
                onClick={addBand}
                disabled={submitting || bands.length >= 20}
                className="rounded-lg border border-blue-300 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50 disabled:opacity-50"
              >
                Add Grade Band
              </button>
            </div>

            <div className="space-y-4">
              {bands.map((band, index) => (
                <div
                  key={index}
                  className="grid grid-cols-1 gap-3 rounded-lg border border-gray-200 bg-gray-50 p-4 sm:grid-cols-2 lg:grid-cols-5"
                >
                  <div>
                    <label htmlFor={`grade-${index}`} className="mb-1 block text-xs font-semibold text-gray-600">
                      Grade
                    </label>
                    <input
                      id={`grade-${index}`}
                      value={band.grade}
                      onChange={(event) => updateBand(index, 'grade', event.target.value)}
                      maxLength={10}
                      required
                      disabled={submitting}
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2"
                    />
                  </div>

                  <div>
                    <label htmlFor={`minimum-${index}`} className="mb-1 block text-xs font-semibold text-gray-600">
                      Minimum %
                    </label>
                    <input
                      id={`minimum-${index}`}
                      type="number"
                      min="0"
                      max="100"
                      step="0.01"
                      value={band.minimumPercent}
                      onChange={(event) => updateBand(index, 'minimumPercent', event.target.value)}
                      required
                      disabled={submitting}
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2"
                    />
                  </div>

                  <div>
                    <label htmlFor={`maximum-${index}`} className="mb-1 block text-xs font-semibold text-gray-600">
                      Maximum %
                    </label>
                    <input
                      id={`maximum-${index}`}
                      type="number"
                      min="0"
                      max="100"
                      step="0.01"
                      value={band.maximumPercent}
                      onChange={(event) => updateBand(index, 'maximumPercent', event.target.value)}
                      required
                      disabled={submitting}
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2"
                    />
                  </div>

                  <div>
                    <label htmlFor={`remark-${index}`} className="mb-1 block text-xs font-semibold text-gray-600">
                      Remark
                    </label>
                    <input
                      id={`remark-${index}`}
                      value={band.remark}
                      onChange={(event) => updateBand(index, 'remark', event.target.value)}
                      maxLength={150}
                      required
                      disabled={submitting}
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2"
                    />
                  </div>

                  <div className="flex items-end">
                    <button
                      type="button"
                      onClick={() => removeBand(index)}
                      disabled={submitting || bands.length <= 2}
                      className="w-full rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-40"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs text-gray-500">
              Grade ranges must collectively cover 0% to 100%, without gaps or overlaps.
            </p>
          </div>

          {error && (
            <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {error}
            </div>
          )}

          {success && (
            <div role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
              {success}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting || deletingScaleId !== null}
            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {submitting
              ? editingScale
                ? 'Saving Changes...'
                : 'Creating Grading Scale...'
              : editingScale
                ? 'Save Changes'
                : 'Create Grading Scale'}
          </button>
          {editingScale && (
            <button
              type="button"
              onClick={cancelEditing}
              disabled={submitting}
              className="ml-3 rounded-lg border border-gray-300 px-6 py-3 font-semibold text-slate-700 hover:bg-gray-50 disabled:opacity-50"
            >
              Cancel Edit
            </button>
          )}
        </form>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-800">Existing Grading Scales</h2>
            <p className="mt-1 text-sm text-gray-500">
              {scales.length} grading scale{scales.length === 1 ? '' : 's'} configured.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void loadScales()}
            disabled={loading}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-gray-50 disabled:opacity-50"
          >
            {loading ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>

        {loading ? (
          <div className="rounded-lg border bg-white p-8 text-center text-gray-500">
            Loading grading scales...
          </div>
        ) : scales.length === 0 ? (
          <div className="rounded-lg border border-dashed bg-white p-10 text-center text-gray-500">
            No grading scales have been configured yet.
          </div>
        ) : (
          <div className="space-y-5">
            {scales.map((scale) => (
              <article key={scale.id} className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-5">
                  <div>
                    <h3 className="font-bold text-slate-800">{scale.name}</h3>
                    <p className="mt-1 text-sm text-gray-500">
                      {scale.description || 'No description provided.'}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                      {scale.assessmentCount} assessment{scale.assessmentCount === 1 ? '' : 's'}
                    </span>
                    <button
                      type="button"
                      onClick={() => startEditing(scale)}
                      disabled={submitting || deletingScaleId !== null}
                      className="rounded-md border border-blue-200 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => void deleteScale(scale)}
                      disabled={
                        scale.assessmentCount > 0 ||
                        submitting ||
                        deletingScaleId !== null
                      }
                      title={
                        scale.assessmentCount > 0
                          ? 'Cannot delete a grading scale used by academic assessments.'
                          : undefined
                      }
                      className="rounded-md border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {deletingScaleId === scale.id ? 'Deleting...' : 'Delete'}
                    </button>
                    {scale.assessmentCount > 0 && (
                      <span className="text-xs text-gray-500">
                        Assessments linked
                      </span>
                    )}
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-5 py-3 font-semibold text-gray-700">Grade</th>
                        <th className="px-5 py-3 font-semibold text-gray-700">Minimum %</th>
                        <th className="px-5 py-3 font-semibold text-gray-700">Maximum %</th>
                        <th className="px-5 py-3 font-semibold text-gray-700">Remark</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {scale.gradeBands.map((band) => (
                        <tr key={band.id ?? band.grade}>
                          <td className="px-5 py-3 font-semibold text-slate-800">{band.grade}</td>
                          <td className="px-5 py-3 text-gray-700">{band.minimumPercent}%</td>
                          <td className="px-5 py-3 text-gray-700">{band.maximumPercent}%</td>
                          <td className="px-5 py-3 text-gray-700">{band.remark}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
