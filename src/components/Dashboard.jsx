import React from 'react';
import { Rabbit, HeartPulse, Sparkles, AlertTriangle, CalendarCheck } from 'lucide-react';
import { formatearFecha, diasRestantes } from '../utils/dateUtils';

export default function Dashboard({ conejos, reproducciones }) {
  const totalConejos = conejos.length;
  const hembrasGestantes = reproducciones.filter((r) => r.estado === 'Gestante').length;
  const camadasActivas = reproducciones.filter((r) => r.estado === 'Parida' && r.vivos > 0).length;

  const alertas = reproducciones
    .filter((r) => r.estado === 'Gestante')
    .flatMap((r) => {
      const coneja = conejos.find((c) => c.id === r.hembraId);
      const nombreConeja = coneja ? `${coneja.nombre} (${coneja.id})` : r.hembraId;
      const diasParto = diasRestantes(r.fechaEstimadaParto);
      const diasNido = diasRestantes(r.fechaNido);

      const items = [];

      if (diasNido !== null && diasNido <= 4 && diasNido >= -2) {
        items.push({
          id: `${r.id}-nido`,
          tipo: 'nido',
          titulo: 'Colocar Nido / Paridera',
          coneja: nombreConeja,
          fecha: r.fechaNido,
          dias: diasNido,
          critico: diasNido <= 0,
        });
      }

      if (diasParto !== null && diasParto <= 3 && diasParto >= -2) {
        items.push({
          id: `${r.id}-parto`,
          tipo: 'parto',
          titulo: 'Fecha Estimada de Parto',
          coneja: nombreConeja,
          fecha: r.fechaEstimadaParto,
          dias: diasParto,
          critico: diasParto <= 0,
        });
      }

      return items;
    });

  return (
    <div className="space-y-5 pb-20">
      <div>
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Panel General</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">Resumen y estado productivo de la granja</p>
      </div>

      {/* Métricas */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white dark:bg-slate-800 p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-700 shadow-sm flex flex-col justify-between transition-colors">
          <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-2">
            <Rabbit className="w-4 h-4" />
          </div>
          <div>
            <span className="text-2xl font-black text-slate-800 dark:text-slate-100">{totalConejos}</span>
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 leading-tight">Total Conejos</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-700 shadow-sm flex flex-col justify-between transition-colors">
          <div className="w-8 h-8 rounded-lg bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center mb-2">
            <HeartPulse className="w-4 h-4" />
          </div>
          <div>
            <span className="text-2xl font-black text-slate-800 dark:text-slate-100">{hembrasGestantes}</span>
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 leading-tight">Gestantes</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-700 shadow-sm flex flex-col justify-between transition-colors">
          <div className="w-8 h-8 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-2">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <span className="text-2xl font-black text-slate-800 dark:text-slate-100">{camadasActivas}</span>
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 leading-tight">Camadas</p>
          </div>
        </div>
      </div>

      {/* Alertas */}
      <section className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200/80 dark:border-slate-700 shadow-sm transition-colors">
        <div className="flex items-center justify-between mb-3 border-b border-slate-100 dark:border-slate-700 pb-2">
          <div className="flex items-center space-x-1.5">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100">Alertas Reproductivas</h3>
          </div>
          <span className="text-xs bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded-full text-slate-600 dark:text-slate-300 font-medium">
            {alertas.length} pendientes
          </span>
        </div>

        {alertas.length === 0 ? (
          <div className="text-center py-6 text-slate-400 dark:text-slate-500">
            <CalendarCheck className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-xs">No hay alertas críticas en los próximos días.</p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {alertas.map((alerta) => (
              <div
                key={alerta.id}
                className={`p-3 rounded-lg border text-xs flex justify-between items-center ${
                  alerta.critico
                    ? 'bg-rose-50/70 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900 text-rose-900 dark:text-rose-200'
                    : 'bg-amber-50/70 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900 text-amber-900 dark:text-amber-200'
                }`}
              >
                <div>
                  <p className="font-bold">{alerta.titulo}</p>
                  <p className="font-medium text-slate-600 dark:text-slate-300">Hembra: {alerta.coneja}</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">Fecha: {formatearFecha(alerta.fecha)}</p>
                </div>
                <div className="text-right">
                  <span
                    className={`inline-block px-2 py-1 rounded font-bold text-[10px] ${
                      alerta.dias <= 0
                        ? 'bg-rose-600 text-white'
                        : 'bg-amber-200 dark:bg-amber-800 text-amber-800 dark:text-amber-200'
                    }`}
                  >
                    {alerta.dias === 0
                      ? '¡Hoy!'
                      : alerta.dias < 0
                      ? `Venció hace ${Math.abs(alerta.dias)}d`
                      : `En ${alerta.dias} días`}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}