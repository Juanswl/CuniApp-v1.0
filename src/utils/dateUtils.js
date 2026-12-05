// Suma días a una fecha en formato YYYY-MM-DD sin desfases horarios
export const sumarDias = (fechaStr, dias) => {
  if (!fechaStr) return '';
  const [year, month, day] = fechaStr.split('-').map(Number);
  const fecha = new Date(year, month - 1, day);
  fecha.setDate(fecha.getDate() + dias);
  return fecha.toISOString().split('T')[0];
};

// Formatea fecha para presentación amigable: DD/MM/AAAA
export const formatearFecha = (fechaStr) => {
  if (!fechaStr) return 'N/D';
  const [year, month, day] = fechaStr.split('-');
  return `${day}/${month}/${year}`;
};

// Calcula la diferencia de días entre hoy y una fecha futura
export const diasRestantes = (fechaStr) => {
  if (!fechaStr) return null;
  const [year, month, day] = fechaStr.split('-').map(Number);
  const fechaObjetivo = new Date(year, month - 1, day);
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  
  const diffTime = fechaObjetivo - hoy;
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};