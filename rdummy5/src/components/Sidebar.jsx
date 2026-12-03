import { useState } from "react";
import { SidebarData } from "./SidebarData";
import { ChevronDown, ChevronUp, } from "lucide-react";
import { Link } from "react-router-dom";

export default function Sidebar({ isOpen, toggleSidebar }) {
  const [openSubMenu, setOpenSubMenu] = useState(null);

  const toggleSubMenu = (title) => {
    setOpenSubMenu(openSubMenu === title ? null : title);
  };

  return (
    <>
      {/* Backdrop gelap (aktif di semua layar saat sidebar terbuka) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 transition-opacity"
          onClick={toggleSidebar}
        />
      )}

      {/* Kontainer Sidebar (Selalu melayang & bergeser berdasarkan state isOpen) */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-200 flex flex-col z-50 transform transition-transform duration-300 ease-in-out
          dark:bg-slate-900 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header Sidebar */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <span className="w-3.5 h-3.5 bg-indigo-600 rounded-full inline-block"></span>
            <span className="font-bold text-gray-800 text-lg dark:text-slate-100">App Name</span>
          </div>
        </div>

        {/* Navigasi / Menu */}
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {SidebarData.map((val, key) => {
            const hasSubmenu = val.subNav && val.subNav.length > 0;
            const isSubMenuOpen = openSubMenu === val.title;

            return (
              <div key={key}>
                {hasSubmenu ? (
                  <div
                    onClick={() => toggleSubMenu(val.title)}
                    className="flex items-center justify-between px-4 py-3 text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-xl cursor-pointer transition-colors font-medium text-sm
                    dark:text-slate-100 dark:hover:bg-slate-500"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-gray-400 dark:text-slate-100">{val.icon}</span>
                      <span>{val.title}</span>
                    </div>
                    {isSubMenuOpen ? (
                      <ChevronUp className="w-4 h-4 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    )}
                  </div>
                ) : (
                  <Link
                    to={val.link}
                    className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-xl transition-colors font-medium text-sm no-underline dark:text-slate-100 dark:hover:bg-slate-500"
                  >
                    <span className="text-gray-400 dark:text-slate-100">{val.icon}</span>
                    <span>{val.title}</span>
                  </Link>
                )}

                {/* Sub-menu Dropdown */}
                {hasSubmenu && isSubMenuOpen && (
                  <div className="pl-11 pr-2 py-1 space-y-1">
                    {val.subNav.map((subItem, subKey) => (
                      <Link
                        key={subKey}
                        to={subItem.link}
                        className="block py-2 px-3 text-sm text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors no-underline dark:text-slate-100 dark:hover:bg-slate-500"
                      >
                        {subItem.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </aside>
    </>
  );
}