import { INFORMES } from "@/lib/anuario";

/** Barras: pedidos de informes de 2026 por bloque. */
export function GraficoInformes() {
  const maximo = INFORMES[0].cantidad;
  return (
    <figure>
      <figcaption className="titular-chico">Pedidos de informes en 2026, por bloque</figcaption>
      <ul className="mt-8 space-y-3">
        {INFORMES.map((x, i) => (
          <li key={x.bloque} className="grid grid-cols-[minmax(0,1fr)] items-center gap-x-5 gap-y-1 sm:grid-cols-[180px_minmax(0,1fr)]">
            <span className={`text-[15px] ${i ? "text-polar/80" : "font-semibold"}`}>{x.bloque}</span>
            <span className="flex items-center gap-3">
              <span
                className={`h-5 rounded-r-[5px] ${i ? "bg-divisor" : "bg-cifra"}`}
                style={{ width: `${(x.cantidad / maximo) * 85}%`, minWidth: 3 }}
              />
              <span className={`tabular-nums ${i ? "text-polar/80" : "font-semibold text-cifra"}`}>{x.cantidad}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-[14px] text-acero">
        Sobre 289 pedidos de toda la Cámara. Fuente: Informe de Gestión Legislativa 2026 del bloque.
      </p>
    </figure>
  );
}
