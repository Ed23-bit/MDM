import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useStore } from "@/lib/store";
import {
  LayoutDashboard, Users, ShieldCheck, UserRound, Calendar,
  CalendarPlus, Stethoscope, Receipt, LogOut, Menu, X, Heart
} from "lucide-react";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/" },
  { section: "Sprint 1 — Acceso y Pacientes" },
  { label: "Usuarios", icon: Users, path: "/usuarios" },
  { label: "Roles y Permisos", icon: ShieldCheck, path: "/roles" },
  { label: "Pacientes", icon: UserRound, path: "/pacientes" },
  { section: "Sprint 2 — Agenda y Facturación" },
  { label: "Calendario", icon: Calendar, path: "/calendario" },
  { label: "Citas", icon: CalendarPlus, path: "/citas" },
  { label: "Servicios y Tarifas", icon: Stethoscope, path: "/servicios" },
  { label: "Facturación", icon: Receipt, path: "/facturacion" },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { currentUser, logout } = useStore();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-foreground/30 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 flex flex-col
        bg-sidebar text-sidebar-foreground transform transition-transform duration-200
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}>
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-5 py-5 border-b border-sidebar-border">
          <div className="w-9 h-9 rounded-lg bg-sidebar-primary flex items-center justify-center">
            <Heart className="w-5 h-5 text-sidebar-primary-foreground" />
          </div>
          <div>
            <h1 className="text-base font-bold font-display text-sidebar-foreground">HealthTools</h1>
            <p className="text-[10px] text-sidebar-muted">Gestión Clínica</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-0.5">
          {navItems.map((item, i) => {
            if ("section" in item) {
              return (
                <p key={i} className="text-[10px] font-semibold uppercase tracking-wider text-sidebar-muted px-3 pt-5 pb-1.5">
                  {item.section}
                </p>
              );
            }
            const Icon = item.icon!;
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path!}
                onClick={() => setSidebarOpen(false)}
                className={`
                  flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors
                  ${active
                    ? "bg-sidebar-accent text-sidebar-primary"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                  }
                `}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* User */}
        <div className="p-4 border-t border-sidebar-border">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-sidebar-primary/20 flex items-center justify-center text-xs font-bold text-sidebar-primary">
              {currentUser?.name?.charAt(0) ?? "U"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium truncate text-sidebar-foreground">{currentUser?.name}</p>
              <p className="text-[10px] text-sidebar-muted capitalize">{currentUser?.role}</p>
            </div>
            <button onClick={logout} className="p-1.5 rounded-md hover:bg-sidebar-accent text-sidebar-muted hover:text-sidebar-foreground transition-colors">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-14 border-b bg-card flex items-center px-4 gap-3 shrink-0">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-1.5 rounded-md hover:bg-muted">
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div className="flex-1" />
          <span className="text-xs text-muted-foreground">
            {new Date().toLocaleDateString("es-DO", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </span>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6 animate-fade-in">
          {children}
        </main>
      </div>
    </div>
  );
}
