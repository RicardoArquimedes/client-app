export function money(n: number) {
  return n.toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
}

// El backend serializa el enum EstadoVenta como número (0 Pendiente, 1 Confirmada,
// 2 Entregada, 3 Cancelada), no como texto.
const ESTADOS: Record<number, string> = {
  0: "Pendiente",
  1: "Confirmada",
  2: "Entregada",
  3: "Cancelada",
};

export function estadoLabel(estado: number | string): string {
  if (typeof estado === "number") return ESTADOS[estado] ?? `Estado ${estado}`;
  return estado;
}

export function estadoClass(estado: number | string): string {
  return estadoLabel(estado).toLowerCase();
}
