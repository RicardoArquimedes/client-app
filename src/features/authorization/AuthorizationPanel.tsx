import { useState } from "react";
import "./authorization.css";
import { authorizeSeller, checkAuthorization } from "../../api";
import { Loader } from "../../components/Loader";

export function AuthorizationPanel() {
  const [sellerId, setSellerId] = useState("V01");
  const [authorized, setAuthorized] = useState<boolean | null>(null);
  const [expirationDate, setExpirationDate] = useState("2026-12-31");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState<"check" | "authorize" | null>(null);

  const check = async () => {
    setError("");
    setLoading("check");
    try {
      const res = await checkAuthorization(sellerId);
      setAuthorized(res.autorizado);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(null);
    }
  };

  const authorize = async () => {
    setError("");
    setMessage("");
    setLoading("authorize");
    try {
      await authorizeSeller(sellerId, expirationDate);
      setMessage(`${sellerId} queda autorizado hasta ${expirationDate}.`);
      await checkAuthorization(sellerId).then((res) => setAuthorized(res.autorizado));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(null);
    }
  };

  return (
    <>
      <div className="panel">
        <div className="panel-brand">
          <div>
            <h1 className="panel-title">Autorización de vendedores</h1>
            <p className="panel-tagline">Verifica si un vendedor puede operar, o extiende su permiso.</p>
          </div>
          {authorized !== null && loading === null && (
            <span className={`pill ${authorized ? "si" : "no"}`}>
              <span className="pill-dot" />
              {sellerId} {authorized ? "autorizado" : "sin autorización"}
            </span>
          )}
        </div>

        <div className="panel-section">
          <div className="section-row">
            <div className="section-heading">
              <span className="section-badge" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2" />
                  <path d="M4 20c0-4 3.5-7 8-7s8 3 8 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </span>
              <div>
                <span className="section-title">Consultar vendedor</span>
                <span className="section-hint">Revisa si tiene autorización vigente para vender</span>
              </div>
            </div>

            <div className="section-content">
              <div className="field">
                <span className="field-label">ID de vendedor</span>
                <input
                  className="input-code"
                  value={sellerId}
                  onChange={(e) => setSellerId(e.target.value.toUpperCase())}
                  placeholder="V01"
                />
              </div>
              <button onClick={check} disabled={loading !== null}>
                {loading === "check" ? <Loader size="sm" /> : "Consultar"}
              </button>
            </div>
          </div>

          {loading === "check" && (
            <p className="subtitle inline">
              <Loader size="sm" label="Consultando… el backend puede tardar unos segundos si estaba dormido." />
            </p>
          )}

          {authorized !== null && loading === null && (
            <div className={`status-banner ${authorized ? "si" : "no"}`}>
              <span className="dot" />
              <div>
                <strong>{authorized ? "Autorizado" : "Sin autorización vigente"}</strong>
                <br />
                <span className="detail">
                  {authorized
                    ? "Puede registrar ventas en el sistema."
                    : "No podrá registrar ventas hasta que recursos humanos lo autorice."}
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="panel-section">
          <div className="section-row">
            <div className="section-heading">
              <span className="section-badge" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
                  <path d="M3 9.5h18M8 3v4M16 3v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M8.5 14.5l2 2 4.5-4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div>
                <span className="section-title">Extender autorización</span>
                <span className="section-hint">Define hasta cuándo queda habilitado {sellerId || "el vendedor"}</span>
              </div>
            </div>

            <div className="section-content">
              <div className="field">
                <span className="field-label">Vigente hasta</span>
                <input type="date" value={expirationDate} onChange={(e) => setExpirationDate(e.target.value)} />
              </div>
              <button className="secondary" onClick={authorize} disabled={loading !== null}>
                {loading === "authorize" ? <Loader size="sm" /> : "Autorizar vendedor"}
              </button>
            </div>
          </div>

          {message && <p className="ok no-margin">{message}</p>}
          {error && <p className="error no-margin">{error}</p>}
        </div>
      </div>
    </>
  );
}
