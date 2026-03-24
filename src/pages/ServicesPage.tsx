import { useState } from "react";
import { useServices, useAddService, useUpdateService } from "@/hooks/use-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Pencil, Power } from "lucide-react";
import { toast } from "sonner";
import type { Tables } from "@/integrations/supabase/types";

type Service = Tables<"medical_services">;

const emptyForm = { name: "", description: "", price: 0, duration: 30, category: "General", active: true };

export default function ServicesPage() {
  const { data: services = [] } = useServices();
  const addService = useAddService();
  const updateService = useUpdateService();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Service | null>(null);
  const [form, setForm] = useState(emptyForm);

  const openCreate = () => { setEditing(null); setForm(emptyForm); setDialogOpen(true); };
  const openEdit = (s: Service) => {
    setEditing(s);
    setForm({ name: s.name, description: s.description ?? "", price: Number(s.price), duration: s.duration, category: s.category, active: s.active });
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (!form.name || form.price <= 0) return;
    if (editing) {
      updateService.mutate({ id: editing.id, ...form });
      toast.success("Servicio actualizado");
    } else {
      addService.mutate(form);
      toast.success("Servicio creado");
    }
    setDialogOpen(false);
  };

  const toggleActive = (s: Service) => {
    updateService.mutate({ id: s.id, active: !s.active });
    toast.info(s.active ? "Servicio desactivado" : "Servicio activado");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="page-header">Servicios y Tarifas</h1>
          <p className="page-description">Módulo 4 — Registro de servicios médicos y definición de tarifas</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openCreate} className="gap-2"><Plus className="w-4 h-4" /> Nuevo Servicio</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>{editing ? "Editar Servicio" : "Nuevo Servicio"}</DialogTitle></DialogHeader>
            <div className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <Label>Nombre del servicio</Label>
                <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Descripción</Label>
                <Input value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Precio (RD$)</Label>
                  <Input type="number" value={form.price} onChange={e => setForm({ ...form, price: Number(e.target.value) })} />
                </div>
                <div className="space-y-1.5">
                  <Label>Duración (min)</Label>
                  <Input type="number" value={form.duration} onChange={e => setForm({ ...form, duration: Number(e.target.value) })} />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Categoría</Label>
                <Input value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} />
              </div>
              <Button onClick={handleSave} className="w-full">{editing ? "Guardar" : "Crear Servicio"}</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map(s => (
          <div key={s.id} className={`stat-card ${!s.active ? "opacity-50" : ""}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] bg-muted px-2 py-0.5 rounded-full text-muted-foreground">{s.category}</span>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => openEdit(s)}><Pencil className="w-3.5 h-3.5" /></Button>
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => toggleActive(s)}>
                  <Power className={`w-3.5 h-3.5 ${s.active ? "text-success" : "text-destructive"}`} />
                </Button>
              </div>
            </div>
            <h3 className="font-semibold font-display">{s.name}</h3>
            <p className="text-xs text-muted-foreground mt-0.5">{s.description}</p>
            <div className="flex items-baseline gap-1 mt-3">
              <span className="text-xl font-bold font-display text-primary">RD$ {Number(s.price).toLocaleString()}</span>
              <span className="text-xs text-muted-foreground">/ {s.duration} min</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
