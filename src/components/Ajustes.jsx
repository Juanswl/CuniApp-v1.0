import React from 'react';
import { Moon, Sun, Trash2, Download, ShieldAlert, Info } from 'lucide-react';

export default function Ajustes({ 
  modoOscuro, 
  setModoOscuro, 
  conejos, 
  reproducciones, 
  resetearDatos 
}) {

  // Función para exportar la base de datos a un archivo JSON
  const exportarDatos = () => {
    const backup = {
      conejos,
      reproducciones,
      fechaRespaldo: new Date().toISOString()
    };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(backup, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `respaldo_cuniapp_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="space-y-4 pb-20">
      <div>
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Configuración</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">Preferencias del sistema y datos</p>
      </div>

      {/* Opción Modo Oscuro / Claro */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            {modoOscuro ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </div>
          <div>
            <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100">Modo de Pantalla</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {modoOscuro ? 'Modo Oscuro activado' : 'Modo Claro activado'}
            </p>
          </div>
        </div>

        {/* Interruptor Switch */}
        <button
          onClick={() => setModoOscuro(!modoOscuro)}
          className={`w-12 h-6 flex items-center rounded-full p-1 duration-200 transition-colors ${
            modoOscuro ? 'bg-emerald-600' : 'bg-slate-300'
          }`}
        >
          <div
            className={`bg-white w-4 h-4 rounded-full shadow-md transform duration-200 ease-in-out ${
              modoOscuro ? 'translate-x-6' : 'translate-x-0'
            }`}
          />
        </button>
      </div>

      {/* Respaldo y Gestión de Datos */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm p-4 space-y-3">
        <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500">
          Gestión de Información
        </h3>

        {/* Botón Descargar Respaldo */}
        <button
          onClick={exportarDatos}
          className="w-full flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition"
        >
          <div className="flex items-center space-x-2">
            <Download className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Descargar Respaldo (JSON)</span>
          </div>
          <span className="text-[10px] bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 px-2 py-0.5 rounded">
            Exportar
          </span>
        </button>

        {/* Botón Borrar / Resetear */}
        <button
          onClick={resetearDatos}
          className="w-full flex items-center justify-between p-3 rounded-lg bg-rose-50 dark:bg-rose-950/30 hover:bg-rose-100 dark:hover:bg-rose-950/60 text-rose-700 dark:text-rose-300 text-xs font-semibold transition"
        >
          <div className="flex items-center space-x-2">
            <Trash2 className="w-4 h-4 text-rose-600" />
            <span>Restablecer Datos de Fábrica</span>
          </div>
          <ShieldAlert className="w-4 h-4 text-rose-500" />
        </button>
      </div>

      {/* Información del Proyecto Escolar */}
      <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200/80 dark:border-slate-700/80 text-xs text-slate-500 dark:text-slate-400 flex items-start space-x-2.5">
        <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
        <p>
          Los datos se almacenan de manera local en la memoria de este navegador (<span className="font-mono">localStorage</span>). Si borras el historial de navegación, la app volverá a su estado inicial.
        </p>
      </div>
    </div>
  );
}