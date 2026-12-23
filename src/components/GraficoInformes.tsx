import { INFORMES } from "@/lib/anuario";

/** Barras: pedidos de informes de 2026 por bloque. */
export function GraficoInformes() {
  const maximo = INFORMES[0].cantidad;
  return (
    <figure>
      <figcaption className="titulo-3">Pedidos de informes en 2026, por bloque</figcaption>
      <ul className="mt-6 space-y-2.5 text-[15px]">
        {INFORMES.map((x, i) => (
          <li key={x.bloque} className="grid grid-cols-[130px_minmax(0,1fr)] items-center gap-4 sm:grid-cols-[170px_minmax(0,1fr)]">
            <span className={`leading-tight ${i ? "" : "font-bold text-tinta"}`}>{x.bloque}</span>
            <span className="flex items-center gap-3">
              <span className={`h-6 ${i ? "bg-[#c3b9d0]" : "bg-violeta"}`} style={{ width: `${(x.cantidad / maximo) * 84}%`, minWidth: 3 }} />
              <span className={`tabular-nums ${i ? "" : "font-bold text-tinta"}`}>{x.cantidad}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="nota mt-6">Sobre 289 pedidos de toda la Cámara. Fuente: Informe de Gestión Legislativa 2026 del bloque.</p>
    </figure>
  );
}
