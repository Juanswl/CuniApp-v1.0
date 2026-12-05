import React from 'react';
import { LayoutDashboard, Rabbit, HeartHandshake, Settings } from 'lucide-react';

export default function BottomNav({ tabActiva, setTabActiva }) {
  const tabs = [
    { id: 'dashboard', label: 'Inicio', icon: LayoutDashboard },
    { id: 'conejos', label: 'Conejos', icon: Rabbit },
    { id: 'reproduccion', label: 'Reproducción', icon: HeartHandshake },
    { id: 'ajustes', label: 'Ajustes', icon: Settings },
  ];

  return (
    // md:hidden hace que en PC desaparezca por completo
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors duration-200">
      <div className="flex justify-around items-center h-16 px-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const activo = tabActiva === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setTabActiva(tab.id)}
              className={`flex flex-col items-center justify-center w-full h-full transition-colors ${
                activo
                  ? 'text-emerald-600 dark:text-emerald-400 font-bold'
                  : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
              }`}
            >
              <Icon className={`w-5 h-5 mb-1 ${activo ? 'stroke-[2.5]' : 'stroke-2'}`} />
              <span className="text-[11px]">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}