import Link from "next/link";
import { profile } from "@/content/profile";

export function CtaBand() {
  return (
    <section className="container-x pb-8">
      <div className="relative overflow-hidden rounded-3xl border border-accent/40 bg-gradient-to-br from-accent/15 via-card to-accent-2/15 p-8 text-center md:p-14">
        <h2 className="text-3xl font-bold md:text-4xl">Hiring for a 2027 AI placement or graduate role?</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted">Does my profile fit your advert? Check in 10 seconds. {profile.replyTime}.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/fit/" className="btn btn-primary">Check the fit →</Link>
          <a href={`mailto:${profile.email}`} className="btn btn-ghost">Email me</a>
          <a href={profile.cvPath} download className="btn btn-ghost">Download CV</a>
        </div>
      </div>
    </section>
  );
}
