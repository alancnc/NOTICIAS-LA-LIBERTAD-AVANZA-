import { INFORMES } from "@/lib/anuario";

/** Barras: pedidos de informes de 2026 por bloque. */
export function GraficoInformes() {
  const maximo = INFORMES[0].cantidad;
  return (
    <figure>
      <figcaption className="text-[30px] font-bold leading-[1.2]">Pedidos de informes en 2026, por bloque</figcaption>
      <ul className="mt-8 space-y-3">
        {INFORMES.map((x, i) => (
          <li key={x.bloque} className="grid grid-cols-[minmax(0,1fr)] items-center gap-x-5 gap-y-1 sm:grid-cols-[220px_minmax(0,1fr)]">
            <span className={`${i ? "" : "font-bold"}`}>{x.bloque}</span>
            <span className="flex items-center gap-3">
              <span
                className={`h-9 ${i ? "bg-chicle" : "bg-magenta"}`}
                style={{ width: `${(x.cantidad / maximo) * 85}%`, minWidth: 3 }}
              />
              <span className={`font-bold tabular-nums`}>{x.cantidad}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="rotulo mt-8">
        Sobre 289 pedidos de toda la Cámara. Fuente: Informe de Gestión Legislativa 2026 del bloque.
      </p>
    </figure>
  );
}
