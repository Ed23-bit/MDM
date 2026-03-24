import { useState } from "react";
import { usePatients, useAddPatient, useUpdatePatient, useDeletePatient } from "@/hooks/use-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Search, Pencil, Trash2 } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";

type Patient = Tables<"patients">;

const emptyForm = { name: "", last_name: "", email: "", phone: "", dob: "", gender: "M" as Patient["gender"], address: "", blood_type: "O+" };

export default function PatientsPage() {
  const { data: patients = [] } = usePatients();
  const addPatient = useAddPatient();
  const updatePatient = useUpdatePatient();
  const deletePatient = useDeletePatient();
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Patient | null>(null);
  const [form, setForm] = useState(emptyForm);

  const filtered = patients.filter(p =>
    `${p.name} ${p.last_name}`.toLowerCase().includes(search.toLowerCase()) ||
    (p.email ?? "").toLowerCase().includes(search.toLowerCase()) ||
    (p.phone ?? "").includes(search)
  );

  const openCreate = () => { setEditing(null); setForm(emptyForm); setDialogOpen(true); };
  const openEdit = (p: Patient) => {
    setEditing(p);
    setForm({ name: p.name, last_name: p.last_name, email: p.email ?? "", phone: p.phone ?? "", dob: p.dob ?? "", gender: p.gender, address: p.address ?? "", blood_type: p.blood_type ?? "" });
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (!form.name || !form.last_name) return;
    if (editing) {
      updatePatient.mutate({ id: editing.id, ...form });
    } else {
      addPatient.mutate(form);
    }
    setDialogOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="page-header">Gestión de Pacientes</h1>
          <p className="page-description">Módulo 2 — Registro y búsqueda de pacientes</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openCreate} className="gap-2"><Plus className="w-4 h-4" /> Nuevo Paciente</Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>{editing ? "Editar Paciente" : "Registrar Paciente"}</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="space-y-1.5">
                <Label>Nombre</Label>
                <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Apellidos</Label>
                <Input value={form.last_name} onChange={e => setForm({ ...form, last_name: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Email</Label>
                <Input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Teléfono</Label>
                <Input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Fecha Nac.</Label>
                <Input type="date" value={form.dob} onChange={e => setForm({ ...form, dob: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Género</Label>
                <Select value={form.gender} onValueChange={v => setForm({ ...form, gender: v as Patient["gender"] })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="M">Masculino</SelectItem>
                    <SelectItem value="F">Femenino</SelectItem>
                    <SelectItem value="O">Otro</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Tipo Sangre</Label>
                <Input value={form.blood_type} onChange={e => setForm({ ...form, blood_type: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Dirección</Label>
                <Input value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
              </div>
              <div className="col-span-2">
                <Button onClick={handleSave} className="w-full">{editing ? "Guardar" : "Registrar Paciente"}</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Buscar por nombre, email o teléfono..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
      </div>

      <div className="data-table">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Paciente</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Contacto</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">F. Nacimiento</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Sangre</th>
              <th className="text-right px-4 py-3 font-medium text-muted-foreground">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3">
                  <p className="font-medium">{p.name} {p.last_name}</p>
                  <p className="text-xs text-muted-foreground">{p.gender === "M" ? "Masculino" : p.gender === "F" ? "Femenino" : "Otro"}</p>
                </td>
                <td className="px-4 py-3">
                  <p className="text-muted-foreground">{p.email}</p>
                  <p className="text-xs text-muted-foreground">{p.phone}</p>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{p.dob}</td>
                <td className="px-4 py-3"><span className="status-badge status-confirmed">{p.blood_type}</span></td>
                <td className="px-4 py-3 text-right">
                  <div className="flex justify-end gap-1">
                    <Button variant="ghost" size="icon" onClick={() => openEdit(p)}><Pencil className="w-4 h-4" /></Button>
                    <Button variant="ghost" size="icon" onClick={() => deletePatient.mutate(p.id)} className="text-destructive hover:text-destructive"><Trash2 className="w-4 h-4" /></Button>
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
