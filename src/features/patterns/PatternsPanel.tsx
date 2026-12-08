import { useState } from "react";
import "./patterns.css";
import { runPatronesDemo } from "../../api";
import type { PatronesDemoResult } from "../../types";
import { Loader } from "../../components/Loader";

export function PatternsPanel() {
  const [result, setResult] = useState<PatronesDemoResult | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const run = async () => {
    setError("");
    setLoading(true);
    try {
      const data = await runPatronesDemo();
      setResult(data);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h1>Patrones GoF</h1>
      <p className="subtitle">
        Ejecuta en el backend el flujo de un pedido en el que colaboran los seis patrones aplicados a PoliMarket
        (Proxy, Facade, Factory Method, Observer, Command y Strategy) y muestra el registro paso a paso
        (GET /api/patrones/demo).
      </p>

      <div className="field-row">
        <button onClick={run} disabled={loading}>
          {loading ? <Loader size="sm" /> : "Ejecutar flujo de pedido"}
        </button>
      </div>

      {loading && (
        <p className="subtitle inline">
          <Loader size="sm" label="Ejecutando… el backend puede tardar unos segundos si estaba dormido." />
        </p>
      )}

      {result && !loading && (
        <div className="patterns-result">
          <div className="patterns-summary">
            <div className="patterns-summary-item">
              <span className="field-label">Pedido</span>
              <p>{result.mensajePedido}</p>
            </div>
            <div className="patterns-summary-item">
              <span className="field-label">Despacho</span>
              <p>{result.mensajeDespacho}</p>
            </div>
          </div>

          <span className="field-label">Registro del flujo</span>
          <pre className="patterns-log">
            {result.log.map((line, i) => (
              <div className="patterns-log-line" key={i}>
                {line}
              </div>
            ))}
          </pre>
        </div>
      )}

      {error && <p className="error">{error}</p>}
    </>
  );
}
