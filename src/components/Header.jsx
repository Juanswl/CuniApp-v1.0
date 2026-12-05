import React from 'react';

export default function Header() {
  return (
    // md:hidden hace que en PC no se muestre esta barra superior móvil
    <header className="md:hidden sticky top-0 z-30 bg-emerald-700 text-white shadow-md">
      <div className="px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-full bg-white text-emerald-700 flex items-center justify-center text-lg">
            🐇
          </div>
          <div>
            <h1 className="text-base font-bold leading-none">CuniApp</h1>
            <span className="text-[10px] text-emerald-200 uppercase font-semibold">
              Control Cunícola
            </span>
          </div>
        </div>
        <span className="text-[11px] bg-emerald-800 px-2 py-0.5 rounded-full border border-emerald-600">
          v1.0 Escolar
        </span>
      </div>
    </header>
  );
}