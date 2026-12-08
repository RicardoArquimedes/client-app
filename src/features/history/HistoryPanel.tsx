import { useEffect, useState } from "react";
import "./history.css";
import { getClientHistory, listClients } from "../../api";
import type { Client, Sale } from "../../types";
import { Loader } from "../../components/Loader";
import { estadoClass, estadoLabel, money } from "../../lib/format";

export function HistoryPanel() {
  const [clients, setClients] = useState<Client[]>([]);
  const [clientId, setClientId] = useState("");
  const [sales, setSales] = useState<Sale[] | null>(null);
  const [error, setError] = useState("");
  const [loadingClients, setLoadingClients] = useState(true);
  const [loadingHistory, setLoadingHistory] = useState(false);

  useEffect(() => {
    listClients()
      .then((data) => {
        setClients(data);
        if (data.length) setClientId(data[0].idCliente);
      })
      .catch((e) => setError((e as Error).message))
      .finally(() => setLoadingClients(false));
  }, []);

  const check = async () => {
    if (!clientId) return;
    setError("");
    setLoadingHistory(true);
    try {
      const data = await getClientHistory(clientId);
      setSales(data);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoadingHistory(false);
    }
  };

  return (
    <>
      <h1>Historial de ventas</h1>
      <p className="subtitle">Consulta las ventas ya registradas para un cliente (GET /api/ventas/historial).</p>

      <div className="field-row">
        <div className="field">
          <span className="field-label">Cliente</span>
          <select value={clientId} onChange={(e) => setClientId(e.target.value)} disabled={loadingClients}>
            {clients.length === 0 && <option value="">{loadingClients ? "Cargando…" : "Sin clientes"}</option>}
            {clients.map((c) => (
              <option key={c.idCliente} value={c.idCliente}>
                {c.nombre}
              </option>
            ))}
          </select>
        </div>
        <button onClick={check} disabled={loadingClients || loadingHistory || !clientId}>
          {loadingHistory ? <Loader size="sm" /> : "Consultar historial"}
        </button>
      </div>

      {loadingHistory && (
        <p className="subtitle">
          <Loader size="sm" label="Consultando… el backend puede tardar unos segundos si estaba dormido." />
        </p>
      )}

      {sales !== null && !loadingHistory && (
        sales.length === 0 ? (
          <p className="subtitle">Este cliente todavía no tiene ventas registradas.</p>
        ) : (
          <div className="history-list">
            {sales.map((s) => (
              <div className="history-card" key={s.idVenta}>
                <div className="history-head">
                  <strong>{s.idVenta}</strong>
                  <span className={`chip ${estadoClass(s.estado)}`}>{estadoLabel(s.estado)}</span>
                </div>
                <div className="subtitle">
                  {new Date(s.fecha).toLocaleString("es-CO")} · vendedor {s.idVendedor}
                </div>
                {s.detalles.map((d, i) => (
                  <div className="ticket-line" key={`${s.idVenta}-${d.idProducto}-${i}`}>
                    <span>{d.idProducto}</span>
                    <span className="cant">×{d.cantidad}</span>
                    <span className="subtotal">{money(d.subtotal)}</span>
                  </div>
                ))}
                <div className="ticket-total">
                  <span className="label">Total</span>
                  <span className="value">{money(s.total)}</span>
                </div>
              </div>
            ))}
          </div>
        )
      )}

      {error && <p className="error">{error}</p>}
    </>
  );
}
