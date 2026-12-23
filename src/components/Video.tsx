/** No descarga nada hasta que se le da play. */
export function Video({
  src,
  titulo,
  className = "",
}: {
  src: string;
  titulo: string;
  className?: string;
}) {
  return (
    <video controls playsInline preload="none" poster={`${src}.jpg`} aria-label={titulo} className={`rounded-ficha bg-black ${className}`}>
      <source src={`${src}.mp4`} type="video/mp4" />
    </video>
  );
}
