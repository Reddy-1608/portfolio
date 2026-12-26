export function VideoEmbed({ url, title }: { url?: string; title: string }) {
  if (!url) return <div className="grid aspect-video place-items-center rounded-2xl border border-dashed border-border bg-bg-soft text-muted">Demo coming soon</div>;
  const yt = url.match(/(?:youtu\.be\/|v=)([\w-]{11})/)?.[1];
  if (yt) return <iframe className="aspect-video w-full rounded-2xl" src={`https://www.youtube-nocookie.com/embed/${yt}`} title={`${title} demo`} loading="lazy" allowFullScreen />;
  return <video className="aspect-video w-full rounded-2xl" src={url} controls preload="none" aria-label={`${title} demo`} />;
}
