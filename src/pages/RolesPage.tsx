import { ShieldCheck, Eye, Pencil, Trash2, UserPlus, Settings } from "lucide-react";

const roles = [
  {
    name: "Administrador",
    description: "Acceso total al sistema, gestión de usuarios y configuración",
    permissions: ["Gestión de usuarios", "Roles y permisos", "Pacientes", "Citas", "Facturación", "Reportes", "Configuración"],
    color: "bg-primary/10 text-primary border-primary/20",
    icon: Settings,
    users: 1,
  },
  {
    name: "Doctor",
    description: "Acceso a agenda, pacientes y consultas médicas",
    permissions: ["Ver pacientes", "Gestión de citas", "Calendario", "Ver servicios"],
    color: "bg-info/10 text-info border-info/20",
    icon: Eye,
    users: 2,
  },
  {
    name: "Recepcionista",
    description: "Registro de pacientes, gestión de citas y facturación básica",
    permissions: ["Registro pacientes", "Crear citas", "Facturación", "Búsqueda pacientes"],
    color: "bg-success/10 text-success border-success/20",
    icon: UserPlus,
    users: 1,
  },
];

const permissionMatrix = [
  { module: "Usuarios", admin: "CRUD", doctor: "Leer", receptionist: "—" },
  { module: "Roles", admin: "CRUD", doctor: "—", receptionist: "—" },
  { module: "Pacientes", admin: "CRUD", doctor: "Leer", receptionist: "CRUD" },
  { module: "Citas", admin: "CRUD", doctor: "CRUD", receptionist: "CRUD" },
  { module: "Servicios", admin: "CRUD", doctor: "Leer", receptionist: "Leer" },
  { module: "Facturación", admin: "CRUD", doctor: "Leer", receptionist: "Crear/Leer" },
  { module: "Reportes", admin: "CRUD", doctor: "Leer", receptionist: "—" },
  { module: "Configuración", admin: "CRUD", doctor: "—", receptionist: "—" },
];

export default function RolesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-header">Roles y Permisos</h1>
        <p className="page-description">Módulo 1 — Definición de roles y matriz de permisos del sistema</p>
      </div>

      {/* Role Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        {roles.map(r => (
          <div key={r.name} className="stat-card space-y-3">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center border ${r.color}`}>
                <r.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold font-display">{r.name}</h3>
                <p className="text-xs text-muted-foreground">{r.users} usuario(s)</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">{r.description}</p>
            <div className="flex flex-wrap gap-1.5">
              {r.permissions.map(p => (
                <span key={p} className="text-[11px] bg-muted px-2 py-0.5 rounded-full text-muted-foreground">{p}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Permission Matrix */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <ShieldCheck className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-semibold font-display">Matriz de Permisos</h2>
        </div>
        <div className="data-table">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Módulo</th>
                <th className="text-center px-4 py-3 font-medium text-muted-foreground">Administrador</th>
                <th className="text-center px-4 py-3 font-medium text-muted-foreground">Doctor</th>
                <th className="text-center px-4 py-3 font-medium text-muted-foreground">Recepcionista</th>
              </tr>
            </thead>
            <tbody>
              {permissionMatrix.map(row => (
                <tr key={row.module} className="border-b last:border-0">
                  <td className="px-4 py-3 font-medium">{row.module}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={row.admin === "CRUD" ? "status-badge status-active" : "text-muted-foreground text-xs"}>{row.admin}</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={row.doctor === "CRUD" ? "status-badge status-confirmed" : "text-muted-foreground text-xs"}>{row.doctor}</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={row.receptionist.includes("CRUD") || row.receptionist.includes("Crear") ? "status-badge status-pending" : "text-muted-foreground text-xs"}>{row.receptionist}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
