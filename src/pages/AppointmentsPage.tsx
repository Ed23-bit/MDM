import { useState } from "react";
import { useAppointments, useAddAppointment, useUpdateAppointment, usePatients, useServices, useProfiles } from "@/hooks/use-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, CheckCircle, XCircle, Bell, Search } from "lucide-react";
import { toast } from "sonner";

export default function AppointmentsPage() {
  const { data: appointments = [] } = useAppointments();
  const { data: patients = [] } = usePatients();
  const { data: services = [] } = useServices();
  const { data: profiles = [] } = useProfiles();
  const addAppointment = useAddAppointment();
  const updateAppointment = useUpdateAppointment();

  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState({ patient_id: "", doctor_id: "", service_id: "", date: "", time: "", notes: "" });

  const doctors = profiles.filter(u => u.role === "doctor" || u.role === "admin");
  const filtered = appointments.filter(a =>
    `${a.patient?.name} ${a.patient?.last_name}`.toLowerCase().includes(search.toLowerCase()) ||
    a.doctor?.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreate = () => {
    if (!form.patient_id || !form.doctor_id || !form.service_id || !form.date || !form.time) return;
    addAppointment.mutate({
      patient_id: form.patient_id,
      doctor_id: form.doctor_id,
      service_id: form.service_id,
      date: form.date,
      time: form.time,
      notes: form.notes || null,
      status: "pendiente",
    });
    setDialogOpen(false);
    toast.success("Cita creada exitosamente");
  };

  const confirm = (id: string) => { updateAppointment.mutate({ id, status: "confirmada" }); toast.success("Cita confirmada"); };
  const cancel = (id: string) => { updateAppointment.mutate({ id, status: "cancelada" }); toast.info("Cita cancelada"); };
  const remind = (name: string) => { toast.success(`Recordatorio enviado a ${name}`); };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="page-header">Gestión de Citas</h1>
          <p className="page-description">Módulo 3 — Crear, confirmar, cancelar citas y enviar recordatorios</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2"><Plus className="w-4 h-4" /> Nueva Cita</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Nueva Cita</DialogTitle></DialogHeader>
            <div className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <Label>Paciente</Label>
                <Select value={form.patient_id} onValueChange={v => setForm({ ...form, patient_id: v })}>
                  <SelectTrigger><SelectValue placeholder="Seleccionar paciente" /></SelectTrigger>
                  <SelectContent>
                    {patients.map(p => <SelectItem key={p.id} value={p.id}>{p.name} {p.last_name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Doctor</Label>
                <Select value={form.doctor_id} onValueChange={v => setForm({ ...form, doctor_id: v })}>
                  <SelectTrigger><SelectValue placeholder="Seleccionar doctor" /></SelectTrigger>
                  <SelectContent>
                    {doctors.map(d => <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Servicio</Label>
                <Select value={form.service_id} onValueChange={v => setForm({ ...form, service_id: v })}>
                  <SelectTrigger><SelectValue placeholder="Seleccionar servicio" /></SelectTrigger>
                  <SelectContent>
                    {services.filter(s => s.active).map(s => <SelectItem key={s.id} value={s.id}>{s.name} – RD$ {Number(s.price).toLocaleString()}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Fecha</Label>
                  <Input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
                </div>
                <div className="space-y-1.5">
                  <Label>Hora</Label>
                  <Input type="time" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Notas</Label>
                <Input value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Observaciones..." />
              </div>
              <Button onClick={handleCreate} className="w-full">Crear Cita</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Buscar citas..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
      </div>

      <div className="data-table">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Paciente</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Doctor</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Servicio</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Fecha/Hora</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Estado</th>
              <th className="text-right px-4 py-3 font-medium text-muted-foreground">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(a => (
              <tr key={a.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-medium">{a.patient?.name} {a.patient?.last_name}</td>
                <td className="px-4 py-3 text-muted-foreground">{a.doctor?.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{a.service?.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{a.date} {a.time}</td>
                <td className="px-4 py-3">
                  <span className={`status-badge ${
                    a.status === "confirmada" ? "status-confirmed" :
                    a.status === "pendiente" ? "status-pending" :
                    a.status === "cancelada" ? "status-cancelled" : "status-active"
                  }`}>{a.status}</span>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex justify-end gap-1">
                    {a.status === "pendiente" && (
                      <>
                        <Button variant="ghost" size="icon" onClick={() => confirm(a.id)} title="Confirmar">
                          <CheckCircle className="w-4 h-4 text-success" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => cancel(a.id)} title="Cancelar">
                          <XCircle className="w-4 h-4 text-destructive" />
                        </Button>
                      </>
                    )}
                    {a.status !== "cancelada" && (
                      <Button variant="ghost" size="icon" onClick={() => remind(`${a.patient?.name} ${a.patient?.last_name}`)} title="Recordatorio">
                        <Bell className="w-4 h-4 text-warning" />
                      </Button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
