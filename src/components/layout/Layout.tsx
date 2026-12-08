import type { ReactNode } from "react";
import "./layout.css";
import { Header } from "./Header";
import { Footer } from "./Footer";
import type { Tab } from "./types";

type LayoutProps = {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
  children: ReactNode;
};

export function Layout({ activeTab, onTabChange, children }: LayoutProps) {
  return (
    <div className="app">
      <Header activeTab={activeTab} onTabChange={onTabChange} />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
