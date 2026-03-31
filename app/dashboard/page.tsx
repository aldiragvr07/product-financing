"use client";

import { 
  ShieldCheck, 
  UsersRound, 
  PackageSearch, 
  TrendingUp, 
  ArrowUpRight, 
  Activity,
  UserPlus,
  Clock,
  ArrowRight
} from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const stats = [
    { label: "Total Role", value: "3", icon: ShieldCheck, trend: "+0%", color: "indigo" },
    { label: "Total Partner", value: "24", icon: UsersRound, trend: "+12.5%", color: "purple" },
    { label: "Product Catalog", value: "156", icon: PackageSearch, trend: "+5.2%", color: "blue" },
    { label: "Active Tracking", value: "12", icon: Activity, trend: "-2.1%", color: "rose" },
  ];

  const recentActivity = [
    { id: 1, type: "user", action: "User baru mendaftar", time: "2 jam yang lalu", icon: UserPlus },
    { id: 2, type: "status", action: "Partner 'KOPJASFAS' diupdate", time: "4 jam yang lalu", icon: Activity },
    { id: 3, type: "product", action: "Produk 'Elektronik' ditambahkan", time: "5 jam yang lalu", icon: PackageSearch },
    { id: 4, type: "role", action: "Role 'Manager' diatur ulang", time: "1 hari yang lalu", icon: ShieldCheck },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-10 animate-in fade-in duration-700">
      {/* Header Section */}
      <section className="relative overflow-hidden p-8 rounded-3xl bg-[#0B1120] text-white shadow-2xl border border-slate-800">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500 rounded-full mix-blend-screen filter blur-[100px] opacity-20 -mr-20 -mt-20"></div>
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight">
                Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Admin!</span>
              </h1>
              <p className="mt-2 text-slate-400 max-w-md">
                Monitor and manage your product financing ecosystem from our new Master Control Panel.
              </p>
            </div>
            <div className="flex gap-3">
              <button className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 rounded-xl font-semibold transition-all shadow-lg shadow-indigo-600/30">
                View Reports
              </button>
              <button className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 rounded-xl font-semibold border border-slate-700 transition-all">
                Quick Actions
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="group p-6 bg-white rounded-2xl shadow-sm border border-slate-100 hover:border-indigo-200 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/5">
            <div className="flex justify-between items-start">
              <div className={`p-3 rounded-xl bg-${stat.color}-50 text-${stat.color}-600 group-hover:scale-110 transition-transform duration-300`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className={`flex items-center text-xs font-bold ${stat.trend.startsWith('+') ? 'text-green-600' : 'text-rose-500'}`}>
                {stat.trend} <ArrowUpRight className="ml-1 w-3 h-3" />
              </span>
            </div>
            <div className="mt-4">
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">{stat.label}</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-1">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Core Management Modules */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-2xl font-bold text-slate-900 px-1 flex items-center">
            <Activity className="mr-3 w-6 h-6 text-indigo-600" />
            Core Control Modules
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link href="/roles" className="group p-8 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 text-white shadow-lg overflow-hidden relative border border-slate-700">
              <div className="absolute top-0 right-0 p-4 -mr-4 -mt-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <ShieldCheck className="w-40 h-40" />
              </div>
              <h3 className="text-xl font-bold mb-2">Role Control</h3>
              <p className="text-slate-400 text-sm mb-6">Manage administrative permissions and access levels across the system.</p>
              <div className="flex items-center text-xs font-bold text-indigo-400 group-hover:text-white transition-colors">
                MANAGE ACCESS <ArrowRight className="ml-2 w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            <Link href="/partners" className="group p-8 rounded-3xl bg-white text-slate-900 shadow-sm border border-slate-100 hover:border-purple-200 transition-all overflow-hidden relative">
              <div className="absolute top-0 right-0 p-4 -mr-4 -mt-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <UsersRound className="w-40 h-40" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-slate-900">Partner HUB</h3>
              <p className="text-slate-500 text-sm mb-6">Maintain relations and monitor operational status for all financial partners.</p>
              <div className="flex items-center text-xs font-bold text-purple-600 group-hover:text-purple-800 transition-colors">
                PARTNER LIST <ArrowRight className="ml-2 w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
            
            <Link href="/product-category" className="md:col-span-2 group p-8 rounded-3xl bg-white text-slate-900 shadow-sm border border-slate-100 hover:border-blue-200 transition-all overflow-hidden relative flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2 text-slate-900">Catalog Engine</h3>
                <p className="text-slate-500 text-sm max-w-md">Configuring product parameters, pricing tiers, and financing types for accurate processing.</p>
                <div className="mt-6 flex items-center text-xs font-bold text-blue-600 group-hover:text-blue-800 transition-colors uppercase">
                  Open Catalog <ArrowRight className="ml-2 w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
              <div className="hidden md:block p-8 bg-blue-50 rounded-2xl">
                <PackageSearch className="w-16 h-16 text-blue-600" />
              </div>
            </Link>
          </div>
        </div>

        {/* Sidebar Style Info / Activity Feed */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-900 px-1 flex items-center">
            <Clock className="mr-3 w-6 h-6 text-slate-400" />
            Live Feed
          </h2>
          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm space-y-6">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex gap-4 group">
                <div className="shrink-0 w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                  <activity.icon className="w-5 h-5" />
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-semibold text-slate-900">{activity.action}</p>
                  <p className="text-xs text-slate-400">{activity.time}</p>
                </div>
              </div>
            ))}
            <button className="w-full py-4 text-sm font-bold text-slate-400 hover:text-indigo-600 hover:bg-indigo-50/50 rounded-2xl transition-all border border-dashed border-slate-200">
              SEE FULL AUDIT TRAIL
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
