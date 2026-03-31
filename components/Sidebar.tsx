"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { 
  ShieldCheck, 
  UsersRound, 
  PackageSearch,
  LayoutDashboard,
  ChevronDown,
  FileText,
  CreditCard,
  UserCheck,
  CheckCircle,
  BarChart3,
  Settings,
  MenuSquare
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);

  const toggleMenu = (menu: string) => {
    setExpandedMenu(expandedMenu === menu ? null : menu);
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  const navItems = [
    { name: "Role", href: "/roles", icon: ShieldCheck },
    { name: "Partner", href: "/partners", icon: UsersRound },
    { name: "Product Catalog", href: "/product-category", icon: PackageSearch },
  ];

  const legacyItems = [
    { name: "Daftar Nominatif", href: "/dashboard", icon: FileText },
    { name: "Tagihan", href: "/invoices", icon: CreditCard },
    { name: "Data Debitur", href: "/data-debitur", icon: UserCheck },
    { name: "Pelunasan Debitur", href: "/pelunas-debitur", icon: CheckCircle },
    { name: "Laporan Keuangan", href: "/laporan-keuangan", icon: BarChart3 },
    { name: "Profile Setting", href: "/settings", icon: Settings },
  ];

  return (
    <aside className="hidden md:flex flex-col w-72 bg-[#0B1120] text-slate-300 border-r border-slate-800 min-h-screen relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-100px] left-[-100px] w-64 h-64 bg-indigo-500 rounded-full mix-blend-screen filter blur-[100px] opacity-20"></div>
        <div className="absolute bottom-[-100px] right-[-100px] w-64 h-64 bg-purple-500 rounded-full mix-blend-screen filter blur-[100px] opacity-20"></div>
      </div>

      <div className="p-6 flex-1 space-y-8 z-10 overflow-y-auto no-scrollbar">
        {/* Brand / Title Header */}
        <div className="mb-2">
          <h2 className="text-xs tracking-widest text-slate-500 font-bold uppercase mb-4">
            Master Control Panel
          </h2>
          <div className="space-y-2">
            {navItems.map((item) => {
              const active = isActive(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`group relative flex items-center space-x-3 px-4 py-3.5 rounded-xl transition-all duration-300 ${
                    active
                      ? "bg-gradient-to-r from-indigo-600/90 to-purple-600/90 text-white shadow-lg shadow-indigo-900/40"
                      : "hover:bg-slate-800/60 hover:text-white"
                  }`}
                >
                  {active && (
                    <div className="absolute inset-0 bg-white/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  )}
                  <Icon className={`w-5 h-5 ${active ? "text-indigo-100" : "text-slate-400 group-hover:text-indigo-400"} transition-colors`} />
                  <span className={`font-medium tracking-wide ${active ? "text-white" : ""}`}>{item.name}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Separator */}
        <div className="h-px w-full bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800"></div>

        {/* Other Modules - Expandable */}
        <div>
          <button
            onClick={() => toggleMenu("others")}
            className="flex items-center justify-between w-full px-4 py-3 rounded-xl transition-all hover:bg-slate-800/40 group"
          >
            <div className="flex items-center space-x-3">
              <MenuSquare className="w-5 h-5 text-slate-500 group-hover:text-slate-300 transition-colors" />
              <span className="text-sm font-semibold tracking-wide text-slate-400 group-hover:text-slate-200 uppercase">
                Modul Lainnya
              </span>
            </div>
            <ChevronDown
              className={`w-4 h-4 text-slate-500 transition-transform duration-300 ${
                expandedMenu === "others" ? "rotate-180" : ""
              }`}
            />
          </button>

          <div
            className={`transition-all duration-500 ease-in-out overflow-hidden ${
              expandedMenu === "others" ? "max-h-96 opacity-100 mt-2" : "max-h-0 opacity-0"
            }`}
          >
            <div className="space-y-1 pl-4 border-l-2 border-slate-800 ml-6 pb-4">
              {legacyItems.map((item) => {
                const active = isActive(item.href);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center space-x-3 px-4 py-2.5 rounded-lg transition-all text-sm ${
                      active
                        ? "text-indigo-400 font-semibold bg-indigo-500/10"
                        : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* User / Footer Area */}
      <div className="p-4 bg-slate-900 border-t border-slate-800 z-10">
        <div className="flex items-center space-x-3 px-2 py-2 rounded-xl bg-slate-800/50 border border-slate-700/50">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm shadow-md">
            AD
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">Admin System</p>
            <p className="text-xs text-slate-400 truncate">Product Financing</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
