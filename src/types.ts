// Types mirroring the PoliMarket.Api backend DTOs (System.Text.Json serializes as camelCase).
// Field names stay as the backend sends them; only the type names are in English.

export interface Client {
  idCliente: string;
  nombre: string;
  documento: string;
  direccion: string;
  telefono: string;
}

export interface Product {
  idProducto: string;
  nombre: string;
  descripcion: string;
  precioUnitario: number;
  unidadMedida: string;
}

export interface SaleDetailInput {
  idProducto: string;
  cantidad: number;
  precioUnitario: number;
}

export interface SaleDetail extends SaleDetailInput {
  subtotal: number;
}

export interface Sale {
  idVenta: string;
  idVendedor: string;
  idCliente: string;
  fecha: string;
  total: number;
  // The backend serializes the EstadoVenta enum as a number (see estadoLabel in lib/format.ts).
  estado: number;
  detalles: SaleDetail[];
}

export interface ApiError {
  error: string;
}

export interface PatronesDemoResult {
  log: string[];
  mensajePedido: string;
  mensajeDespacho: string;
}
