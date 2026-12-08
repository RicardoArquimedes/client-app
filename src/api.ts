import type { Client, PatronesDemoResult, Product, Sale, SaleDetailInput } from "./types";

// Defaults to the local backend. To test against a deployed backend
// (Render, etc.), create a .env file with: VITE_API_BASE_URL=https://your-url
const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5000";

async function handle<T>(res: Response): Promise<T> {
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) {
    const message = data?.error ?? `Error ${res.status}`;
    throw new Error(message);
  }
  return data as T;
}

// RF1 - Human Resources
export function checkAuthorization(sellerId: string) {
  return fetch(`${BASE_URL}/api/rrhh/autorizado/${sellerId}`).then((r) =>
    handle<{ idVendedor: string; autorizado: boolean }>(r)
  );
}

export function authorizeSeller(sellerId: string, expirationDate: string) {
  const url = `${BASE_URL}/api/rrhh/autorizar/${sellerId}?fechaVencimiento=${encodeURIComponent(
    expirationDate
  )}`;
  return fetch(url, { method: "POST" }).then((r) => handle(r));
}

// RF2 - Sales
export function listClients() {
  return fetch(`${BASE_URL}/api/ventas/clientes`).then((r) => handle<Client[]>(r));
}

export function registerSale(sellerId: string, clientId: string, details: SaleDetailInput[]) {
  return fetch(`${BASE_URL}/api/ventas`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ idVendedor: sellerId, idCliente: clientId, detalles: details }),
  }).then((r) => handle<Sale>(r));
}

export function getClientHistory(clientId: string) {
  return fetch(`${BASE_URL}/api/ventas/historial/${clientId}`).then((r) => handle<Sale[]>(r));
}

// RF3 - Warehouse
export function listAvailableProducts() {
  return fetch(`${BASE_URL}/api/bodega/productos`).then((r) => handle<Product[]>(r));
}

export function checkAvailability(productId: string) {
  return fetch(`${BASE_URL}/api/bodega/disponibilidad/${productId}`).then((r) =>
    handle<{ idProducto: string; disponible: number }>(r)
  );
}

// Patrones GoF (unidad 4) - flujo de ensamblaje de un pedido
export function runPatronesDemo() {
  return fetch(`${BASE_URL}/api/patrones/demo`).then((r) => handle<PatronesDemoResult>(r));
}
