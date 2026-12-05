import React from 'react';
import { LayoutDashboard, Rabbit, HeartHandshake, Settings, Moon, Sun } from 'lucide-react';

export default function Sidebar({ tabActiva, setTabActiva, modoOscuro, setModoOscuro }) {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard General', icon: LayoutDashboard },
    { id: 'conejos', label: 'Inventario Conejos', icon: Rabbit },
    { id: 'reproduccion', label: 'Control Reproducción', icon: HeartHandshake },
    { id: 'ajustes', label: 'Configuración', icon: Settings },
  ];

  return (
    // 'h-screen sticky top-0' mantiene la barra fija a la izquierda sin importar cuánto bajes
    <aside className="hidden md:flex flex-col w-72 h-screen sticky top-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-6 justify-between shrink-0 transition-colors">
      <div className="space-y-8">
        {/* Logo */}
        <div className="flex items-center space-x-3 px-2">
          <div className="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center text-2xl shadow-lg shadow-emerald-600/30">
            🐇
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-800 dark:text-slate-100 leading-tight">CuniApp</h1>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 tracking-wider uppercase">
              Control Cunícola
            </span>
          </div>
        </div>

        {/* Enlaces */}
        <nav className="space-y-1.5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const activo = tabActiva === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setTabActiva(tab.id)}
                className={`w-full flex items-center space-x-3.5 px-4 py-3 rounded-xl text-sm font-semibold transition ${
                  activo
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Switch de modo oscuro al pie */}
      <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
        <button
          onClick={() => setModoOscuro(!modoOscuro)}
          className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-800 transition"
        >
          <div className="flex items-center space-x-2.5">
            {modoOscuro ? <Moon className="w-4 h-4 text-emerald-400" /> : <Sun className="w-4 h-4 text-amber-500" />}
            <span>{modoOscuro ? 'Modo Oscuro' : 'Modo Claro'}</span>
          </div>
          <span className="text-[10px] bg-slate-200 dark:bg-slate-700 px-2 py-0.5 rounded font-bold">
            Cambiar
          </span>
        </button>
      </div>
    </aside>
  );
}