import { useProfiles, usePatients, useAppointments, useInvoices, useServices } from "@/hooks/use-data";
import { Users, UserRound, Calendar, Receipt, TrendingUp, Clock } from "lucide-react";

export default function DashboardPage() {
  const { data: profiles = [] } = useProfiles();
  const { data: patients = [] } = usePatients();
  const { data: appointments = [] } = useAppointments();
  const { data: invoices = [] } = useInvoices();
  const { data: services = [] } = useServices();

  const today = new Date().toISOString().split("T")[0];

  const stats = [
    { label: "Usuarios", value: profiles.filter(u => u.status === "active").length, icon: Users, color: "text-primary" },
    { label: "Pacientes", value: patients.length, icon: UserRound, color: "text-info" },
    { label: "Citas Hoy", value: appointments.filter(a => a.date === today).length, icon: Calendar, color: "text-success" },
    { label: "Facturas", value: invoices.length, icon: Receipt, color: "text-warning" },
  ];

  const recentAppointments = [...appointments]
    .sort((a, b) => `${b.date}${b.time}`.localeCompare(`${a.date}${a.time}`))
    .slice(0, 5);
  const totalRevenue = invoices.filter(i => i.status === "pagada").reduce((s, i) => s + Number(i.total), 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-header">Dashboard</h1>
        <p className="page-description">Resumen general del sistema HealthTools</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(s => (
          <div key={s.label} className="stat-card">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <s.icon className={`w-5 h-5 ${s.color}`} />
            </div>
            <p className="text-2xl font-bold font-display mt-2">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="stat-card">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-5 h-5 text-success" />
            <h3 className="font-semibold font-display">Ingresos Cobrados</h3>
          </div>
          <p className="text-3xl font-bold font-display text-foreground">
            RD$ {totalRevenue.toLocaleString("es-DO")}
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            {invoices.filter(i => i.status === "pagada").length} facturas pagadas · {services.length} servicios activos
          </p>
        </div>

        <div className="stat-card">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="w-5 h-5 text-primary" />
            <h3 className="font-semibold font-display">Últimas Citas</h3>
          </div>
          <div className="space-y-2.5">
            {recentAppointments.map(a => (
              <div key={a.id} className="flex items-center justify-between text-sm">
                <div>
                  <p className="font-medium">{a.patient?.name} {a.patient?.last_name}</p>
                  <p className="text-xs text-muted-foreground">{a.service?.name} · {a.date} {a.time}</p>
                </div>
                <span className={`status-badge ${
                  a.status === "confirmada" ? "status-confirmed" :
                  a.status === "pendiente" ? "status-pending" :
                  a.status === "cancelada" ? "status-cancelled" :
                  "status-active"
                }`}>
                  {a.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
