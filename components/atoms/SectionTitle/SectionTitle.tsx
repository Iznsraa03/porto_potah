type SectionTitleProps = {
  id: string;
  title: string;
  subtitle?: string;
};

export function SectionTitle({ id, title, subtitle }: SectionTitleProps) {
  return (
    <div className="mb-12">
      <h2 id={id} className="text-3xl sm:text-4xl font-medium tracking-tight text-text-primary">
        {title}
      </h2>
      {subtitle && <p className="mt-3 max-w-xl text-base text-text-secondary">{subtitle}</p>}
    </div>
  );
}
