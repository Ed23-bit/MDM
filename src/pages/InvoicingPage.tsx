import { useState } from "react";
import { useInvoices, useAddInvoice, useUpdateInvoice, useAppointments, useServices } from "@/hooks/use-data";
import { Button } from "@/components/ui/button";
import { Receipt, Plus, FileText } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const TAX_RATE = 0.18;

export default function InvoicingPage() {
  const { data: invoices = [] } = useInvoices();
  const { data: appointments = [] } = useAppointments();
  const { data: services = [] } = useServices();
  const addInvoice = useAddInvoice();
  const updateInvoice = useUpdateInvoice();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState("");

  const invoiceableAppointments = appointments.filter(
    a => a.status === "confirmada" && !invoices.some(i => i.appointment_id === a.id)
  );

  const handleCreate = () => {
    const appt = appointments.find(a => a.id === selectedAppointment);
    if (!appt) return;
    if (appt.status !== "confirmada") {
      toast.error("Solo se pueden facturar citas con estado CONFIRMADA");
      return;
    }
    const amount = Number(appt.service?.price ?? 0);
    const tax = Math.round(amount * TAX_RATE);
    addInvoice.mutate({
      appointment_id: appt.id,
      amount, tax, total: amount + tax,
      status: "pendiente",
    });
    setDialogOpen(false);
    setSelectedAppointment("");
    toast.success("Factura generada exitosamente");
  };

  const markPaid = (id: string) => { updateInvoice.mutate({ id, status: "pagada" }); toast.success("Factura marcada como pagada"); };
  const markVoid = (id: string) => { updateInvoice.mutate({ id, status: "anulada" }); toast.info("Factura anulada"); };

  const totalPaid = invoices.filter(i => i.status === "pagada").reduce((s, i) => s + Number(i.total), 0);
  const totalPending = invoices.filter(i => i.status === "pendiente").reduce((s, i) => s + Number(i.total), 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="page-header">Facturación</h1>
          <p className="page-description">Módulo 4 — Generación de facturas (solo citas confirmadas)</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2" disabled={invoiceableAppointments.length === 0}>
              <Plus className="w-4 h-4" /> Generar Factura
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Generar Factura</DialogTitle></DialogHeader>
            <div className="space-y-4 pt-2">
              <div className="bg-accent/50 rounded-lg p-3 text-xs text-accent-foreground">
                <strong>Regla de negocio:</strong> Solo se pueden facturar citas con estado <em>confirmada</em>.
              </div>
              <div className="space-y-1.5">
                <Label>Cita confirmada</Label>
                <Select value={selectedAppointment} onValueChange={setSelectedAppointment}>
                  <SelectTrigger><SelectValue placeholder="Seleccionar cita" /></SelectTrigger>
                  <SelectContent>
                    {invoiceableAppointments.map(a => (
                      <SelectItem key={a.id} value={a.id}>
                        {a.patient?.name} {a.patient?.last_name} — {a.service?.name} ({a.date})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              {selectedAppointment && (() => {
                const appt = appointments.find(a => a.id === selectedAppointment);
                const amt = Number(appt?.service?.price ?? 0);
                const tax = Math.round(amt * TAX_RATE);
                return (
                  <div className="bg-muted rounded-lg p-3 space-y-1 text-sm">
                    <div className="flex justify-between"><span>Subtotal:</span><span>RD$ {amt.toLocaleString()}</span></div>
                    <div className="flex justify-between"><span>ITBIS (18%):</span><span>RD$ {tax.toLocaleString()}</span></div>
                    <div className="flex justify-between font-bold border-t pt-1 mt-1"><span>Total:</span><span>RD$ {(amt + tax).toLocaleString()}</span></div>
                  </div>
                );
              })()}
              <Button onClick={handleCreate} className="w-full" disabled={!selectedAppointment}>Generar Factura</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="stat-card">
          <p className="text-sm text-muted-foreground">Total Cobrado</p>
          <p className="text-2xl font-bold font-display text-success mt-1">RD$ {totalPaid.toLocaleString()}</p>
        </div>
        <div className="stat-card">
          <p className="text-sm text-muted-foreground">Pendiente de Cobro</p>
          <p className="text-2xl font-bold font-display text-warning mt-1">RD$ {totalPending.toLocaleString()}</p>
        </div>
        <div className="stat-card">
          <p className="text-sm text-muted-foreground">Total Facturas</p>
          <p className="text-2xl font-bold font-display mt-1">{invoices.length}</p>
        </div>
      </div>

      <div className="data-table">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Factura</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Paciente</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Servicio</th>
              <th className="text-right px-4 py-3 font-medium text-muted-foreground">Total</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Estado</th>
              <th className="text-right px-4 py-3 font-medium text-muted-foreground">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map(inv => (
              <tr key={inv.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-medium font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-muted-foreground" />
                    {inv.id.slice(0, 8).toUpperCase()}
                  </div>
                </td>
                <td className="px-4 py-3">{inv.appointment?.patient?.name} {inv.appointment?.patient?.last_name}</td>
                <td className="px-4 py-3 text-muted-foreground">{inv.appointment?.service?.name}</td>
                <td className="px-4 py-3 text-right font-semibold">RD$ {Number(inv.total).toLocaleString()}</td>
                <td className="px-4 py-3">
                  <span className={`status-badge ${
                    inv.status === "pagada" ? "status-active" :
                    inv.status === "pendiente" ? "status-pending" : "status-cancelled"
                  }`}>{inv.status}</span>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex justify-end gap-1">
                    {inv.status === "pendiente" && (
                      <>
                        <Button variant="ghost" size="sm" onClick={() => markPaid(inv.id)} className="text-xs text-success">Cobrar</Button>
                        <Button variant="ghost" size="sm" onClick={() => markVoid(inv.id)} className="text-xs text-destructive">Anular</Button>
                      </>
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
