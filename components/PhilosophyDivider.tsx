type PhilosophyDividerData = {
  eyebrow?: string;
  dividerHeadlinePrefix?: string;
  dividerHeadlineAccent?: string;
  dividerHeadlineSuffix?: string;
  dividerBody?: string;
};

export function PhilosophyDivider({ data }: { data?: PhilosophyDividerData }) {
  const d = data ?? {};
  return (
    <section className="relative overflow-hidden border-y border-white/10 px-6 py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(217,70,239,.18),transparent_62%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80" />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <p className="eyebrow">{d.eyebrow ?? 'ROWMAN Philosophy'}</p>
        <h2 className="mt-6 text-5xl font-bold leading-tight tracking-[-0.04em] md:text-7xl">
          {d.dividerHeadlinePrefix ?? 'Fashion as '}
          <span className="text-accent">{d.dividerHeadlineAccent ?? 'identity,'}</span>
          <br />
          {d.dividerHeadlineSuffix ?? 'resilience, and ritual.'}
        </h2>
        {d.dividerBody && (
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-white/60">
            {d.dividerBody}
          </p>
        )}
      </div>
    </section>
  );
}
