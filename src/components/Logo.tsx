import Image from "next/image";

/** Isotipo del espacio, en negro. El PNG original es blanco sobre transparente. */
export function AguilaLLA({ className = "" }: { className?: string }) {
  return (
    <Image src="/aguila-lla.png" alt="" width={719} height={576} className={`brightness-0 ${className}`} />
  );
}
