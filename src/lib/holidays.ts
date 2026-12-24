/**
 * Feriados (festivos) para demarcar en la malla.
 *
 * Colombia 2026 — se agregan a medida que se planifican los meses.
 * Formato: fecha ISO `YYYY-MM-DD` → nombre del festivo.
 */
export const HOLIDAYS: Record<string, string> = {
  "2026-07-20": "Día de la Independencia",
  "2026-10-12": "Día de la Raza", // lunes (Ley Emiliani)
  "2026-11-02": "Día de Todos los Santos", // trasladado (Ley Emiliani)
  "2026-11-16": "Independencia de Cartagena", // trasladado (Ley Emiliani)
  "2026-12-08": "Inmaculada Concepción",
  "2026-12-25": "Navidad",

  // Colombia 2027 (festivos oficiales; Ley Emiliani traslada varios al lunes).
  "2027-01-01": "Año Nuevo",
  "2027-01-11": "Reyes Magos", // trasladado (del 6 de enero)
  "2027-03-22": "San José", // trasladado (del 19 de marzo)
  "2027-03-25": "Jueves Santo",
  "2027-03-26": "Viernes Santo",
  "2027-05-01": "Día del Trabajo",
  "2027-05-10": "Ascensión del Señor", // trasladado
  "2027-05-31": "Corpus Christi", // trasladado
  "2027-06-07": "Sagrado Corazón", // trasladado
  "2027-07-05": "San Pedro y San Pablo", // trasladado (del 29 de junio)
  "2027-07-20": "Día de la Independencia",
  "2027-08-07": "Batalla de Boyacá",
  "2027-08-16": "Asunción de la Virgen", // trasladado (del 15 de agosto)
  "2027-10-18": "Día de la Raza", // trasladado (del 12 de octubre)
  "2027-11-01": "Día de Todos los Santos",
  "2027-11-15": "Independencia de Cartagena", // trasladado (del 11 de noviembre)
  "2027-12-08": "Inmaculada Concepción",
  "2027-12-25": "Navidad",
};

export function isHoliday(isoDate: string): boolean {
  return isoDate in HOLIDAYS;
}

export function holidayName(isoDate: string): string | undefined {
  return HOLIDAYS[isoDate];
}
