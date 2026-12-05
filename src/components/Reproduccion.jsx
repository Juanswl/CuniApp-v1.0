import React, { useState } from 'react';
import { Plus, Calendar, Baby, X } from 'lucide-react';
import { sumarDias, formatearFecha } from '../utils/dateUtils';

export default function Reproduccion({ conejos, reproducciones, setReproducciones }) {
  const [modalMontaAbierto, setModalMontaAbierto] = useState(false);
  const [modalPartoAbierto, setModalPartoAbierto] = useState(false);
  const [reproduccionSeleccionada, setReproduccionSeleccionada] = useState(null);

  const [machoId, setMachoId] = useState('');
  const [hembraId, setHembraId] = useState('');
  const [fechaMonta, setFechaMonta] = useState(new Date().toISOString().split('T')[0]);

  const [vivos, setVivos] = useState(6);
  const [muertos, setMuertos] = useState(0);
  const [fechaParto, setFechaParto] = useState(new Date().toISOString().split('T')[0]);

  const machos = conejos.filter((c) => c.sexo === 'Macho' && c.estado === 'Reproductor');
  const hembras = conejos.filter((c) => c.sexo === 'Hembra' && c.estado === 'Reproductor');

  const fechaEstimadaNido = sumarDias(fechaMonta, 27);
  const fechaEstimadaParto = sumarDias(fechaMonta, 31);

  const registrarMonta = (e) => {
    e.preventDefault();
    if (!machoId || !hembraId || !fechaMonta) {
      alert('Por favor selecciona ambos reproductores y la fecha.');
      return;
    }

    const nuevaMonta = {
      id: `REP-${Date.now().toString().slice(-4)}`,
      machoId,
      hembraId,
      fechaMonta,
      fechaNido: fechaEstimadaNido,
      fechaEstimadaParto,
      estado: 'Gestante',
      vivos: null,
      muertos: null,
      fechaRealParto: null,
    };

    setReproducciones([nuevaMonta, ...reproducciones]);
    setModalMontaAbierto(false);
    setMachoId('');
    setHembraId('');
  };

  const abrirRegistroParto = (rep) => {
    setReproduccionSeleccionada(rep);
    setFechaParto(rep.fechaEstimadaParto || new Date().toISOString().split('T')[0]);
    setVivos(6);
    setMuertos(0);
    setModalPartoAbierto(true);
  };

  const guardarResultadoParto = (e) => {
    e.preventDefault();
    setReproducciones(
      reproducciones.map((r) =>
        r.id === reproduccionSeleccionada.id
          ? {
              ...r,
              estado: 'Parida',
              vivos: parseInt(vivos, 10),
              muertos: parseInt(muertos, 10),
              fechaRealParto: fechaParto,
            }
          : r
      )
    );
    setModalPartoAbierto(false);
  };

  const marcarFallida = (id) => {
    if (window.confirm('¿Marcar este servicio/monta como no gestante (fallida)?')) {
      setReproducciones(
        reproducciones.map((r) => (r.id === id ? { ...r, estado: 'Fallida' } : r))
      );
    }
  };

  return (
    <div className="space-y-4 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Reproducción</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Gestación y control de montas</p>
        </div>
        <button
          onClick={() => {
            if (machos.length === 0 || hembras.length === 0) {
              alert('Debes registrar al menos un Macho y una Hembra con estado "Reproductor".');
              return;
            }
            setMachoId(machos[0]?.id || '');
            setHembraId(hembras[0]?.id || '');
            setModalMontaAbierto(true);
          }}
          className="flex items-center space-x-1 bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-2 rounded-lg text-xs font-semibold shadow transition"
        >
          <Plus className="w-4 h-4" />
          <span>Nueva Monta</span>
        </button>
      </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {reproducciones.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-400 dark:text-slate-500 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
            No hay registros reproductivos activos.
          </div>
        ) : (
          reproducciones.map((rep) => {
            const macho = conejos.find((c) => c.id === rep.machoId);
            const hembra = conejos.find((c) => c.id === rep.hembraId);

            return (
              <div
                key={rep.id}
                className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700 shadow-sm space-y-3 transition-colors"
              >
                <div className="flex justify-between items-start border-b border-slate-100 dark:border-slate-700 pb-2.5">
                  <div>
                    <span className="text-[10px] font-mono font-bold bg-slate-100 dark:bg-slate-700 px-1.5 py-0.5 rounded text-slate-600 dark:text-slate-300">
                      {rep.id}
                    </span>
                    <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100 mt-1">
                      ♀ {hembra ? hembra.nombre : rep.hembraId} × ♂ {macho ? macho.nombre : rep.machoId}
                    </h3>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500">
                      Monta: {formatearFecha(rep.fechaMonta)}
                    </p>
                  </div>
                  <span
                    className={`text-[10px] px-2.5 py-1 rounded-full font-bold ${
                      rep.estado === 'Gestante'
                        ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                        : rep.estado === 'Parida'
                        ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {rep.estado}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 dark:bg-slate-900/60 p-2.5 rounded-lg border border-slate-100 dark:border-slate-700">
                  <div>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block uppercase font-medium">
                      Nido (+27d)
                    </span>
                    <span className="font-semibold text-slate-700 dark:text-slate-200">
                      {formatearFecha(rep.fechaNido)}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block uppercase font-medium">
                      Est. Parto (+31d)
                    </span>
                    <span className="font-semibold text-slate-700 dark:text-slate-200">
                      {formatearFecha(rep.fechaEstimadaParto)}
                    </span>
                  </div>
                </div>

                {rep.estado === 'Parida' && (
                  <div className="flex items-center justify-between text-xs bg-emerald-50/60 dark:bg-emerald-950/40 p-2.5 rounded-lg border border-emerald-100 dark:border-emerald-900">
                    <span className="text-emerald-800 dark:text-emerald-300 font-medium">
                      Parto: {formatearFecha(rep.fechaRealParto)}
                    </span>
                    <div className="flex space-x-2 font-bold">
                      <span className="text-emerald-700 dark:text-emerald-400">Vivos: {rep.vivos}</span>
                      <span className="text-rose-600 dark:text-rose-400">Muertos: {rep.muertos}</span>
                    </div>
                  </div>
                )}

                {rep.estado === 'Gestante' && (
                  <div className="flex space-x-2 pt-1">
                    <button
                      onClick={() => abrirRegistroParto(rep)}
                      className="w-full flex items-center justify-center space-x-1.5 bg-emerald-600 hover:bg-emerald-700 text-white py-1.5 rounded-lg text-xs font-semibold shadow transition"
                    >
                      <Baby className="w-3.5 h-3.5" />
                      <span>Registrar Parto</span>
                    </button>
                    <button
                      onClick={() => marcarFallida(rep.id)}
                      className="px-3 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 py-1.5 rounded-lg text-xs font-semibold transition"
                    >
                      Falló
                    </button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Modal Monta */}
      {modalMontaAbierto && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 w-full max-w-sm rounded-2xl p-5 shadow-xl border border-slate-100 dark:border-slate-700 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100">Registrar Monta</h3>
              <button
                onClick={() => setModalMontaAbierto(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={registrarMonta} className="space-y-3">
              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 uppercase">
                  Hembra Reproductora
                </label>
                <select
                  required
                  value={hembraId}
                  onChange={(e) => setHembraId(e.target.value)}
                  className="w-full mt-1 px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-xs bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500 outline-none"
                >
                  <option value="">Selecciona hembra...</option>
                  {hembras.map((h) => (
                    <option key={h.id} value={h.id}>
                      {h.nombre} ({h.id}) - {h.raza}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 uppercase">
                  Macho Reproductor
                </label>
                <select
                  required
                  value={machoId}
                  onChange={(e) => setMachoId(e.target.value)}
                  className="w-full mt-1 px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-xs bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500 outline-none"
                >
                  <option value="">Selecciona macho...</option>
                  {machos.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.nombre} ({m.id}) - {m.raza}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 uppercase">Fecha de Monta</label>
                <input
                  type="date"
                  required
                  value={fechaMonta}
                  onChange={(e) => setFechaMonta(e.target.value)}
                  className="w-full mt-1 px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-xs bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div className="bg-emerald-50/70 dark:bg-emerald-950/40 p-3 rounded-lg border border-emerald-100 dark:border-emerald-900 text-xs space-y-1.5">
                <span className="font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  Cálculo Automático:
                </span>
                <p className="text-slate-600 dark:text-slate-300 text-[11px]">
                  • Nido (+27 d): <strong>{formatearFecha(fechaEstimadaNido)}</strong>
                </p>
                <p className="text-slate-600 dark:text-slate-300 text-[11px]">
                  • Parto (+31 d): <strong>{formatearFecha(fechaEstimadaParto)}</strong>
                </p>
              </div>

              <div className="pt-2 flex space-x-2">
                <button
                  type="button"
                  onClick={() => setModalMontaAbierto(false)}
                  className="w-1/2 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2 text-xs font-semibold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 shadow"
                >
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Parto */}
      {modalPartoAbierto && reproduccionSeleccionada && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 w-full max-w-sm rounded-2xl p-5 shadow-xl border border-slate-100 dark:border-slate-700 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100">Resultado del Parto</h3>
              <button
                onClick={() => setModalPartoAbierto(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={guardarResultadoParto} className="space-y-3">
              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 uppercase">
                  Fecha Real de Parto
                </label>
                <input
                  type="date"
                  required
                  value={fechaParto}
                  onChange={(e) => setFechaParto(e.target.value)}
                  className="w-full mt-1 px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-xs bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 uppercase">
                    Gazapos Vivos
                  </label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={vivos}
                    onChange={(e) => setVivos(e.target.value)}
                    className="w-full mt-1 px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-xs bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 font-bold focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 uppercase">
                    Nacidos Muertos
                  </label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={muertos}
                    onChange={(e) => setMuertos(e.target.value)}
                    className="w-full mt-1 px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-xs bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 font-bold focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>
              </div>

              <div className="pt-2 flex space-x-2">
                <button
                  type="button"
                  onClick={() => setModalPartoAbierto(false)}
                  className="w-1/2 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2 text-xs font-semibold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 shadow"
                >
                  Registrar Parto
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}