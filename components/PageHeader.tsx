export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <header className="mb-10">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-2 text-4xl font-bold md:text-5xl">{title}</h1>
      {intro && <p className="mt-4 max-w-2xl text-muted">{intro}</p>}
    </header>
  );
}
