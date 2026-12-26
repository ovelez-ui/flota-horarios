"use client";

import { ReactNode } from "react";
import { ScrollText, Clock, CalendarDays, Store, Star, ArrowRightLeft, Table2, ShieldCheck, AlertTriangle } from "lucide-react";
import { Badge, Card, CardContent, Eyebrow, IconChip } from "@/components/ui";
import { useFleetStore } from "@/hooks/use-shift-assignment";

/** Severidad de una política al asignar un turno. */
function Rigor({ type }: { type: "bloquea" | "advierte" }) {
  return type === "bloquea" ? (
    <Badge variant="danger">Bloquea</Badge>
  ) : (
    <Badge variant="warning">Advierte</Badge>
  );
}

function Policy({ icon, title, rigor, children }: { icon: ReactNode; title: string; rigor?: "bloquea" | "advierte"; children: ReactNode }) {
  return (
    <div className="flex gap-3 rounded-lg border border-line-soft bg-surface p-3.5">
      <span className="mt-0.5 shrink-0 text-brand-600">{icon}</span>
      <div className="min-w-0">
        <div className="mb-0.5 flex flex-wrap items-center gap-2">
          <h3 className="font-semibold text-ink">{title}</h3>
          {rigor && <Rigor type={rigor} />}
        </div>
        <p className="text-sm leading-relaxed text-muted">{children}</p>
      </div>
    </div>
  );
}

function Strong({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-ink">{children}</strong>;
}

/**
 * Módulo Políticas: referencia de las reglas de operación de la flota.
 * Muestra los valores vigentes del motor de reglas (editables en
 * Configuración → Reglas / Horarios) y las políticas que el sistema aplica.
 */
export function PoliciesPanel() {
  const rules = useFleetStore((s) => s.rules);

  return (
    <div className="space-y-6 pb-10">
      {/* Encabezado */}
      <div>
        <Eyebrow>Operación</Eyebrow>
        <h2 className="mt-1 flex items-center gap-2 text-2xl font-light tracking-tight text-ink">
          <IconChip icon={<ScrollText size={18} />} /> Políticas de operación
        </h2>
        <p className="mt-1 max-w-3xl text-sm text-muted">
          Reglas que la plataforma aplica al planificar la malla. Las marcadas como{" "}
          <Badge variant="danger">Bloquea</Badge> impiden guardar el turno; las de{" "}
          <Badge variant="warning">Advierte</Badge> lo permiten pero avisan. Los valores se editan en{" "}
          <Strong>Configuración → Reglas</Strong> y <Strong>Horarios</Strong>.
        </p>
      </div>

      {/* Reglas de asignación */}
      <Card>
        <CardContent className="pt-5">
          <Eyebrow className="mb-3">Reglas de asignación</Eyebrow>
          <div className="grid gap-3 md:grid-cols-2">
            <Policy icon={<Clock size={18} />} title="Tope de horas mensuales" rigor="bloquea">
              {rules.monthlyHourCap
                ? <>Máximo <Strong>{rules.monthlyHourCap} h</Strong> al mes por repartidor.</>
                : <>Cada repartidor tiene su propio tope mensual (campo <Strong>Tope horas/mes</Strong>).</>}{" "}
              En la malla, la columna <Strong>Horas</Strong> se marca en rojo si el mes lo supera.
            </Policy>

            <Policy icon={<Clock size={18} />} title="Descanso entre turnos" rigor="advierte">
              Mínimo <Strong>{rules.minRestBetweenShiftsHours} h</Strong> entre el fin de un turno y el inicio del siguiente.
            </Policy>

            <Policy icon={<CalendarDays size={18} />} title="Días consecutivos" rigor="bloquea">
              Máximo <Strong>{rules.maxConsecutiveDays} días</Strong> seguidos de trabajo antes de exigir descanso.
            </Policy>

            <Policy icon={<CalendarDays size={18} />} title="Descanso semanal" rigor="bloquea">
              Al menos <Strong>{rules.minRestDaysPerWeek} día(s)</Strong> de descanso en cada ventana de 7 días.
            </Policy>

            <Policy icon={<CalendarDays size={18} />} title="Compensatorio por domingo" rigor="advierte">
              {rules.requireSundayCompensation
                ? <>Trabajar un domingo exige un <Strong>compensatorio (COMP)</Strong> dentro de los <Strong>{rules.sundayCompensationDays} días</Strong> siguientes. El calendario alerta los pendientes.</>
                : <>No se exige compensatorio por domingo trabajado.</>}
            </Policy>

            <Policy icon={<Store size={18} />} title="Zona base" rigor="advierte">
              {rules.enforceZoneMatch
                ? <>Asignar a un repartidor fuera de su zona base genera una advertencia.</>
                : <>No se restringe la asignación fuera de la zona base.</>}
            </Policy>

            {rules.lunchEnabled && (
              <Policy icon={<Clock size={18} />} title="Almuerzo en jornadas largas" rigor="advierte">
                Las jornadas de más de <Strong>{rules.lunchThresholdHours} h</Strong> descuentan{" "}
                <Strong>{rules.lunchHours} h</Strong> de almuerzo del total.
              </Policy>
            )}

            <Policy icon={<ShieldCheck size={18} />} title="Repartidor disponible" rigor="bloquea">
              No se puede asignar un turno a un repartidor cuyo estado no sea <Strong>Activo</Strong> (vacaciones, incapacidad, inactivo).
            </Policy>
          </div>
        </CardContent>
      </Card>

      {/* Horario de los puntos de venta */}
      <Card>
        <CardContent className="pt-5">
          <Eyebrow className="mb-3">Horario de los puntos de venta</Eyebrow>
          <div className="grid gap-3 md:grid-cols-2">
            <Policy icon={<Store size={18} />} title="Apertura y cierre por tienda" rigor="bloquea">
              Cada tienda define su horario por tipo de día (<Strong>Lun–Vie</Strong>, <Strong>Sábado</Strong>,{" "}
              <Strong>Domingo</Strong> y <Strong>Festivos</Strong>). Un turno que empiece antes de la apertura o
              termine después del cierre queda <Strong>bloqueado</Strong>. Se configura en{" "}
              <Strong>Entidades → Puntos de venta</Strong>.
            </Policy>
            <Policy icon={<Star size={18} />} title="Festivos" >
              Los festivos se marcan con <Strong>★</Strong> en la malla y usan la ventana de{" "}
              <Strong>Festivos</Strong> de la tienda, que <Strong>tiene prioridad</Strong> sobre el día de la semana.
              Un día de tienda sin horario no se restringe (ej. 24 h).
            </Policy>
          </div>
        </CardContent>
      </Card>

      {/* Supernumerarios y lectura de la malla */}
      <Card>
        <CardContent className="pt-5">
          <Eyebrow className="mb-3">Supernumerarios y lectura de la malla</Eyebrow>
          <div className="grid gap-3 md:grid-cols-2">
            <Policy icon={<ArrowRightLeft size={18} />} title="Supernumerarios">
              Un repartidor puede <Strong>cubrir otra tienda</Strong> un día puntual: se elige la tienda destino en el
              editor de la celda y se puede dejar una <Strong>nota</Strong>. La celda muestra un marcador y el horario
              se valida contra la <Strong>tienda que cubre</Strong>.
            </Policy>
            <Policy icon={<Table2 size={18} />} title="Columnas de resumen">
              Al final de cada fila: <Strong>Días</Strong> (jornadas laboradas del rango visible, excluye descansos/novedades)
              y <Strong>Horas</Strong> (horas del rango visible; en rojo si el mes supera el tope).
            </Policy>
          </div>
        </CardContent>
      </Card>

      <p className="flex items-start gap-2 text-xs text-muted">
        <AlertTriangle size={14} className="mt-0.5 shrink-0 text-amber-500" aria-hidden />
        Esta página refleja la configuración vigente del sistema. Para cambiar un valor, edítalo en Configuración
        (Reglas / Horarios) o en Entidades; esta vista se actualiza sola.
      </p>
    </div>
  );
}
