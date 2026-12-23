import Link from "next/link";
import { CabeceraPagina } from "@/components/ui";

export default function NoEncontrado() {
  return (
    <>
      <CabeceraPagina titulo="No encontramos esta página">
        Puede que haya cambiado de dirección o que el enlace esté mal escrito.
      </CabeceraPagina>
      <div className="ancho flex items-center gap-6 pb-40">
        <Link href="/" className="boton">Ir al inicio</Link>
        <Link href="/trabajo" className="enlace">Ver el trabajo 2026</Link>
      </div>
    </>
  );
}
