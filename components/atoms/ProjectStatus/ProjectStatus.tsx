type ProjectStatusProps = {
  status: 'Done' | 'On Progress';
  className?: string;
};

export function ProjectStatus({ status, className = '' }: ProjectStatusProps) {
  const isDone = status === 'Done';

  return (
    <p className={`inline-flex items-center gap-2 font-mono text-xs text-text-secondary ${className}`}>
      <span
        aria-hidden="true"
        className={`h-2 w-2 rounded-full ${isDone ? 'bg-zinc-500' : 'bg-amber-400'}`}
      />
      {isDone ? 'Done' : 'In progress'}
    </p>
  );
}
