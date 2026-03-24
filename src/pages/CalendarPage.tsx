import { useAppointments } from "@/hooks/use-data";
import { format, startOfWeek, addDays } from "date-fns";
import { es } from "date-fns/locale";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const hours = Array.from({ length: 10 }, (_, i) => `${(8 + i).toString().padStart(2, "0")}:00`);

export default function CalendarPage() {
  const { data: appointments = [] } = useAppointments();
  const [weekStart, setWeekStart] = useState(() => startOfWeek(new Date(), { weekStartsOn: 1 }));

  const days = Array.from({ length: 6 }, (_, i) => addDays(weekStart, i));

  const prev = () => setWeekStart(addDays(weekStart, -7));
  const next = () => setWeekStart(addDays(weekStart, 7));

  const getAppointmentsForSlot = (date: Date, hour: string) => {
    const dateStr = format(date, "yyyy-MM-dd");
    return appointments.filter(a => a.date === dateStr && a.time.startsWith(hour.split(":")[0]));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="page-header">Calendario de Agenda</h1>
          <p className="page-description">Módulo 3 — Vista semanal de disponibilidad y citas</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={prev}><ChevronLeft className="w-4 h-4" /></Button>
          <span className="text-sm font-medium min-w-[180px] text-center">
            {format(weekStart, "d MMM", { locale: es })} – {format(addDays(weekStart, 5), "d MMM yyyy", { locale: es })}
          </span>
          <Button variant="outline" size="icon" onClick={next}><ChevronRight className="w-4 h-4" /></Button>
        </div>
      </div>

      <div className="data-table overflow-x-auto">
        <table className="w-full text-xs min-w-[700px]">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="px-3 py-2 text-left text-muted-foreground w-16">Hora</th>
              {days.map(d => (
                <th key={d.toString()} className="px-2 py-2 text-center text-muted-foreground">
                  <div className="font-medium capitalize">{format(d, "EEE", { locale: es })}</div>
                  <div className={`text-lg font-bold font-display ${format(d, "yyyy-MM-dd") === format(new Date(), "yyyy-MM-dd") ? "text-primary" : ""}`}>
                    {format(d, "d")}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {hours.map(h => (
              <tr key={h} className="border-b last:border-0">
                <td className="px-3 py-2 text-muted-foreground font-mono text-xs">{h}</td>
                {days.map(d => {
                  const appts = getAppointmentsForSlot(d, h);
                  return (
                    <td key={d.toString()} className="px-1 py-1 align-top">
                      {appts.map(a => (
                        <div key={a.id} className={`rounded-md px-2 py-1.5 mb-1 text-[11px] leading-tight ${
                          a.status === "confirmada" ? "bg-primary/10 text-primary border-l-2 border-primary" :
                          a.status === "pendiente" ? "bg-warning/10 text-warning border-l-2 border-warning" :
                          a.status === "cancelada" ? "bg-destructive/10 text-destructive border-l-2 border-destructive" :
                          "bg-success/10 text-success border-l-2 border-success"
                        }`}>
                          <p className="font-semibold truncate">{a.patient?.name}</p>
                          <p className="truncate">{a.service?.name}</p>
                        </div>
                      ))}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
