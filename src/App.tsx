import { useState } from "react";
import "./App.css";
import { Layout } from "./components/layout/Layout";
import type { Tab } from "./components/layout/types";
import { AuthorizationPanel } from "./features/authorization/AuthorizationPanel";
import { SalePanel } from "./features/sale/SalePanel";
import { HistoryPanel } from "./features/history/HistoryPanel";
import { PatternsPanel } from "./features/patterns/PatternsPanel";

function App() {
  const [tab, setTab] = useState<Tab>("auth");

  return (
    <Layout activeTab={tab} onTabChange={setTab}>
      {tab === "auth" && <AuthorizationPanel />}
      {tab === "sale" && <SalePanel />}
      {tab === "history" && <HistoryPanel />}
      {tab === "patterns" && <PatternsPanel />}
    </Layout>
  );
}

export default App;
