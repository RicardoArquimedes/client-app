import { useEffect, useMemo, useState } from "react";
import "./sale.css";
import { listClients, listAvailableProducts, registerSale } from "../../api";
import type { Client, Product, Sale } from "../../types";
import { Loader } from "../../components/Loader";
import { estadoLabel, money } from "../../lib/format";

export function SalePanel() {
  const [clients, setClients] = useState<Client[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [sellerId, setSellerId] = useState("V01");
  const [clientId, setClientId] = useState("");
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [sale, setSale] = useState<Sale | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingInitial, setLoadingInitial] = useState(true);

  useEffect(() => {
    let pending = 2;
    const markReady = () => {
      pending -= 1;
      if (pending === 0) setLoadingInitial(false);
    };

    listClients()
      .then((data) => {
        setClients(data);
        if (data.length) setClientId(data[0].idCliente);
      })
      .catch((e) => setError((e as Error).message))
      .finally(markReady);

    listAvailableProducts()
      .then(setProducts)
      .catch((e) => setError((e as Error).message))
      .finally(markReady);
  }, []);

  const lines = useMemo(
    () =>
      products
        .map((p) => ({ product: p, quantity: quantities[p.idProducto] ?? 0 }))
        .filter((l) => l.quantity > 0),
    [products, quantities]
  );

  const total = useMemo(
    () => lines.reduce((sum, l) => sum + l.quantity * l.product.precioUnitario, 0),
    [lines]
  );

  const changeQuantity = (productId: string, quantity: number) => {
    // If the client picks the cart back up after seeing the previous sale's
    // receipt, that receipt stops showing (the live cart shows again).
    if (sale) setSale(null);
    setQuantities((prev) => ({ ...prev, [productId]: Math.max(0, quantity) }));
  };

  const submitSale = async () => {
    setError("");
    if (!clientId || lines.length === 0) {
      setError("Selecciona un cliente y al menos un producto.");
      return;
    }
    setLoading(true);
    try {
      const details = lines.map((l) => ({
        idProducto: l.product.idProducto,
        cantidad: l.quantity,
        precioUnitario: l.product.precioUnitario,
      }));
      const newSale = await registerSale(sellerId, clientId, details);
      setSale(newSale);
      setQuantities({});
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  // While the cart has no new lines, the ticket shows the last confirmed
  // sale's receipt instead of sitting empty at "$0".
  const showingReceipt = lines.length === 0 && sale !== null;

  return (
    <>
      <h1>Registrar venta</h1>
      <p className="subtitle">Elige el cliente, ajusta cantidades y confirma — el ticket se arma a la derecha.</p>

      {loadingInitial && (
        <p className="subtitle">
          <Loader label="Cargando clientes y productos… el backend puede tardar unos segundos si estaba dormido." />
        </p>
      )}

      <div className="field-row">
        <div className="field">
          <span className="field-label">Vendedor</span>
          <input value={sellerId} onChange={(e) => setSellerId(e.target.value)} />
        </div>
        <div className="field">
          <span className="field-label">Cliente</span>
          <select value={clientId} onChange={(e) => setClientId(e.target.value)} disabled={loadingInitial}>
            {clients.length === 0 && (
              <option value="">
                {loadingInitial ? "Cargando…" : "Sin clientes — ¿está el backend corriendo?"}
              </option>
            )}
            {clients.map((c) => (
              <option key={c.idCliente} value={c.idCliente}>
                {c.nombre}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="sale-layout">
        <div className="product-list">
          {products.map((p) => (
            <div className="product-row" key={p.idProducto}>
              <div>
                <div className="product-name">{p.nombre}</div>
                <div className="product-unit">{p.unidadMedida}</div>
              </div>
              <div className="product-price">{money(p.precioUnitario)}</div>
              <input
                type="number"
                min={0}
                value={quantities[p.idProducto] ?? ""}
                placeholder="0"
                onChange={(e) => changeQuantity(p.idProducto, Number(e.target.value))}
              />
            </div>
          ))}
          {products.length === 0 && !error && loadingInitial && (
            <p className="subtitle">
              <Loader size="sm" label="Cargando productos disponibles…" />
            </p>
          )}
        </div>

        <aside className="ticket">
          {showingReceipt ? (
            <>
              <h2>Última venta registrada</h2>
              <p className="feedback ok" style={{ marginTop: 0 }}>
                {sale!.idVenta} · {estadoLabel(sale!.estado)}
              </p>
              {sale!.detalles.map((d, i) => (
                <div className="ticket-line" key={`${d.idProducto}-${i}`}>
                  <span>{d.idProducto}</span>
                  <span className="cant">×{d.cantidad}</span>
                  <span className="subtotal">{money(d.subtotal)}</span>
                </div>
              ))}
              <div className="ticket-total">
                <span className="label">Total</span>
                <span className="value">{money(sale!.total)}</span>
              </div>
              <p className="subtitle" style={{ marginTop: "0.75rem" }}>
                Ajusta cantidades a la izquierda para registrar otra venta.
              </p>
            </>
          ) : (
            <>
              <h2>Ticket</h2>
              {lines.length === 0 ? (
                <p className="empty">Aún no has agregado productos.</p>
              ) : (
                lines.map((l) => (
                  <div className="ticket-line" key={l.product.idProducto}>
                    <span>{l.product.nombre}</span>
                    <span className="cant">×{l.quantity}</span>
                    <span className="subtotal">{money(l.quantity * l.product.precioUnitario)}</span>
                  </div>
                ))
              )}
              <div className="ticket-total">
                <span className="label">Total</span>
                <span className="value">{money(total)}</span>
              </div>
              <button onClick={submitSale} disabled={lines.length === 0 || loading}>
                {loading ? <Loader size="sm" label="Registrando…" /> : "Registrar venta"}
              </button>
            </>
          )}
          {error && <p className="feedback error">{error}</p>}
        </aside>
      </div>
    </>
  );
}
