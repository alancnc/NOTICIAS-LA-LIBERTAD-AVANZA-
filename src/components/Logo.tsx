import Image from "next/image";

/** Logotipo de La Libertad Avanza Misiones. */
export function Logo({ claro = false, className = "" }: { claro?: boolean; className?: string }) {
  return (
    <Image
      src={claro ? "/logo-lla-blanco.png" : "/logo-lla-violeta.png"}
      alt="La Libertad Avanza Misiones"
      width={700}
      height={347}
      priority={!claro}
      sizes="140px"
      className={className}
    />
  );
}

/** Águila en marca de agua, para fondos violetas. */
export function Aguila({ className = "" }: { className?: string }) {
  return (
    <Image src="/aguila-lla.png" alt="" width={719} height={576} className={`pointer-events-none absolute opacity-10 ${className}`} />
  );
}

/** La línea de las sierras del Anuario. */
export function Sierras({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none" fill="none" aria-hidden="true" className={`pointer-events-none absolute inset-x-0 bottom-0 h-[70px] w-full ${className}`}>
      <path d="M0 84C150 62 210 60 290 38S430 4 500 14s110 38 230 36 190-46 290-42 130 40 210 46 140 14 210 30" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
