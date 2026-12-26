import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x grid min-h-[60vh] place-items-center py-16 text-center">
      <div>
        <p aria-hidden="true" className="text-6xl motion-safe:animate-bounce">🧑‍🚀</p>
        <h1 className="mt-4 text-4xl font-bold">Lost in space</h1>
        <p className="mt-3 text-muted">This page drifted out of orbit. Head back to Earth.</p>
        <Link href="/" className="btn btn-primary mt-6">Back to the home page</Link>
      </div>
    </section>
  );
}
