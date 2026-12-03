import { useEffect, useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { Menu, Sun, Moon } from "lucide-react";
import Sidebar from "./components/Sidebar";
import HomePage from "./pages/HomePage";
import NetBrowPage from "./pages/NetBrowPage";
import FindingsPage from "./pages/NetAud/FindingsPage";
import GoldParaPage from "./pages/NetAud/GoldParaPage";
import IRPage from "./pages/NetAud/IRPage";
import ConRepPage from "./pages/ConRepPage";

const PAGE_TITLES = {
  "/dashb": "Dashboard",
  "/netbrow": "Network Browser",
  "/netau/findings": "Findings",
  "/netau/golden": "Golden Parameters",
  "/netau/iroam": "iRoam",
  "/conrep": "Configuration Report",
};

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const { pathname } = useLocation();

  const toggleSidebar = () => setIsOpen((prev) => !prev);
  const toggleDarkMode = () => setIsDark((prev) => !prev);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const headerTitle = PAGE_TITLES[pathname] ?? "Dashboard";

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 font-sans text-gray-800 dark:bg-slate-950 dark:text-slate-100">
      <Sidebar isOpen={isOpen} toggleSidebar={toggleSidebar} />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-gray-200 bg-white px-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={toggleSidebar}
            aria-label="Toggle sidebar"
            className="cursor-pointer rounded-lg p-1.5 text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 focus:outline-none dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white">
            <Menu size={20} />
          </button>

          <h1 className="truncate text-lg font-bold text-gray-800 dark:text-slate-100">
            {headerTitle}
          </h1>

          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label="Toggle dark mode"
            className="cursor-pointer rounded-lg bg-gray-100 p-2 text-gray-700 transition-colors hover:bg-gray-200 dark:bg-slate-800 dark:text-yellow-400 dark:hover:bg-slate-700">
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </header>

        <main className="min-h-0 flex-1 overflow-y-auto bg-white p-4 dark:bg-slate-900">
          <div className="min-h-full">
            <Routes>
              <Route path="/" element={<Navigate to="/dashb" replace />} />
              <Route path="/dashb" element={<HomePage />} />
              <Route path="/netbrow" element={<NetBrowPage />} />
              <Route path="/netau/findings" element={<FindingsPage />} />
              <Route path="/netau/golden" element={<GoldParaPage />} />
              <Route path="/netau/iroam" element={<IRPage />} />
              <Route path="/conrep" element={<ConRepPage />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
}