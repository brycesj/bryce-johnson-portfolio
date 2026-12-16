type VideoEmbedProps = {
  src: string;
  caption?: string;
  poster?: string;
};

export function VideoEmbed({ src, caption, poster }: VideoEmbedProps) {
  const driveMatch = src.match(/drive\.google\.com\/file\/d\/([^/]+)/);
  const embedSrc = driveMatch ? `https://drive.google.com/file/d/${driveMatch[1]}/preview` : src;

  return (
    <figure className="mx-auto w-full overflow-hidden rounded-2xl border border-cyan-300/20 bg-slate-950 shadow-soft shadow-cyan-950/20">
      {driveMatch ? (
        <iframe
          src={embedSrc}
          title={caption ?? "Project video"}
          className="aspect-video w-full"
          allow="autoplay; encrypted-media; picture-in-picture"
          loading="lazy"
          allowFullScreen
        />
      ) : (
        <video className="aspect-video w-full object-contain" controls playsInline preload="metadata" poster={poster} aria-label={caption ?? "Project video"}>
          <source src={src} />
          Your browser does not support the video tag.
        </video>
      )}
      {caption || driveMatch ? (
        <figcaption className="border-t border-white/10 bg-slate-900 px-4 py-3 text-sm font-medium text-slate-200">
          {caption}
          {driveMatch ? <>{" "}<a href={src} target="_blank" rel="noreferrer" className="text-cyan-200 underline">Open in Google Drive</a></> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
