import "../../styles/layout.scss";
import Header from "./Header";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";

export default function AppLayout() {
  return (
    <div className="app-layout">
      <aside className="sidebar">
        <Sidebar />
      </aside>

      <div className="main-section">
        <header className="header">
          <Header />
        </header>

        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
