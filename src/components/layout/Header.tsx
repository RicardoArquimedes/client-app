import { Logo } from "../Logo";
import type { Tab } from "./types";

type HeaderProps = {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
};

export function Header({ activeTab, onTabChange }: HeaderProps) {
  return (
    <header className="topbar">
      <span className="brand">
        <Logo size={26} />
        PoliMarket
      </span>
      <nav>
        <button className={activeTab === "auth" ? "active" : ""} onClick={() => onTabChange("auth")}>
          Autorización
        </button>
        <button className={activeTab === "sale" ? "active" : ""} onClick={() => onTabChange("sale")}>
          Registrar venta
        </button>
        <button className={activeTab === "history" ? "active" : ""} onClick={() => onTabChange("history")}>
          Historial
        </button>
        <button className={activeTab === "patterns" ? "active" : ""} onClick={() => onTabChange("patterns")}>
          Patrones
        </button>
      </nav>
    </header>
  );
}
