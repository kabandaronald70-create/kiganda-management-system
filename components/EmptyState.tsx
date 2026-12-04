interface EmptyStateProps {
  title: string;
  description: string;
  headingLevel?: 'h2' | 'h3';
}

export default function EmptyState({
  title,
  description,
  headingLevel = 'h2',
}: EmptyStateProps) {
  const Heading = headingLevel;

  return (
    <div
      role="status"
      className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm"
    >
      <Heading className="text-xl font-semibold text-slate-800">
        {title}
      </Heading>

      <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600">
        {description}
      </p>
    </div>
  );
}