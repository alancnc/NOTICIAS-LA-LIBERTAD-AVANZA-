import Image from "next/image";

/** Isotipo del espacio. PNG blanco con fondo transparente. */
export function AguilaLLA({
  className = "",
  alt = "",
}: {
  className?: string;
  alt?: string;
}) {
  return (
    <Image src="/aguila-lla.png" alt={alt} width={719} height={576} className={className} />
  );
}
