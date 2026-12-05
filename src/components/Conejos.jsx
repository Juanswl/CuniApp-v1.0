import React, { useState } from 'react';
import { Plus, Trash2, Edit2, X, Search } from 'lucide-react';
import { formatearFecha } from '../utils/dateUtils';

const ESTADOS = ['Reproductor', 'Gazapo', 'En engorde', 'Vendido'];
const RAZAS = ['Neozelandés', 'California', 'Chinchilla', 'Mariposa', 'Leonado de Borgoña', 'Criollo'];

export default function Conejos({ conejos, setConejos }) {
  const [modalAbierto, setModalAbierto] = useState(false);
  const [filtro, setFiltro] = useState('');
  const [conejoEditando, setConejoEditando] = useState(null);

  const [formData, setFormData] = useState({
    id: '',
    nombre: '',
    raza: 'Neozelandés',
    sexo: 'Hembra',
    fechaNacimiento: '',
    estado: 'Reproductor',
  });

  const abrirModal = (conejo = null) => {
    if (conejo) {
      setConejoEditando(conejo);
      setFormData(conejo);
    } else {
      setConejoEditando(null);
      setFormData({
        id: `C${Math.floor(100 + Math.random() * 900)}`,
        nombre: '',
        raza: 'Neozelandés',
        sexo: 'Hembra',
        fechaNacimiento: new Date().toISOString().split('T')[0],
        estado: 'Reproductor',
      });
    }
    setModalAbierto(true);
  };

  const guardarConejo = (e) => {
    e.preventDefault();
    if (!formData.id.trim() || !formData.nombre.trim()) return;

    if (conejoEditando) {
      setConejos(conejos.map((c) => (c.id === conejoEditando.id ? formData : c)));
    } else {
      if (conejos.some((c) => c.id.toLowerCase() === formData.id.toLowerCase())) {
        alert('Ya existe un conejo con ese ID/Identificador.');
        return;
      }
      setConejos([...conejos, formData]);
    }
    setModalAbierto(false);
  };

  const eliminarConejo = (id) => {
    if (window.confirm(`¿Estás seguro de eliminar el registro ${id}?`)) {
      setConejos(conejos.filter((c) => c.id !== id));
    }
  };

  const conejosFiltrados = conejos.filter(
    (c) =>
      c.nombre.toLowerCase().includes(filtro.toLowerCase()) ||
      c.id.toLowerCase().includes(filtro.toLowerCase()) ||
      c.raza.toLowerCase().includes(filtro.toLowerCase())
  );

  return (
    <div className="space-y-4 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Inventario</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Listado general de animales</p>
        </div>
        <button
          onClick={() => abrirModal()}
          className="flex items-center space-x-1 bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-2 rounded-lg text-xs font-semibold shadow transition"
        >
          <Plus className="w-4 h-4" />
          <span>Nuevo Conejo</span>
        </button>
      </div>

      {/* Buscador */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400 dark:text-slate-500" />
        <input
          type="text"
          placeholder="Buscar por ID, nombre o raza..."
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          className="w-full pl-9 pr-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500 outline-none transition"
        />
      </div>

      {/* Listado de tarjetas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {conejosFiltrados.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-400 dark:text-slate-500 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
            No se encontraron conejos registrados.
          </div>
        ) : (
          conejosFiltrados.map((conejo) => (
            <div
              key={conejo.id}
              className="bg-white dark:bg-slate-800 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-between transition-colors"
            >
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-sm text-slate-800 dark:text-slate-100">
                    {conejo.nombre}
                  </span>
                  <span className="text-[10px] bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-1.5 py-0.5 rounded font-mono font-medium">
                    {conejo.id}
                  </span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                      conejo.sexo === 'Macho'
                        ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300'
                        : 'bg-pink-50 dark:bg-pink-950/60 text-pink-700 dark:text-pink-300'
                    }`}
                  >
                    {conejo.sexo}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {conejo.raza} • Nac: {formatearFecha(conejo.fechaNacimiento)}
                </p>
                <span className="inline-block text-[10px] font-medium bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 rounded">
                  {conejo.estado}
                </span>
              </div>

              <div className="flex items-center space-x-1">
                <button
                  onClick={() => abrirModal(conejo)}
                  className="p-1.5 text-slate-400 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-md hover:bg-slate-50 dark:hover:bg-slate-700/50 transition"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => eliminarConejo(conejo.id)}
                  className="p-1.5 text-slate-400 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 rounded-md hover:bg-slate-50 dark:hover:bg-slate-700/50 transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal */}
      {modalAbierto && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 w-full max-w-sm rounded-2xl p-5 shadow-xl border border-slate-100 dark:border-slate-700 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100">
                {conejoEditando ? 'Editar Conejo' : 'Nuevo Conejo'}
              </h3>
              <button
                onClick={() => setModalAbierto(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={guardarConejo} className="space-y-3">
              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 uppercase">ID / Arete</label>
                <input
                  type="text"
                  required
                  disabled={!!conejoEditando}
                  value={formData.id}
                  onChange={(e) => setFormData({ ...formData, id: e.target.value })}
                  className="w-full mt-1 px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-xs bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 uppercase">Nombre / Alias</label>
                <input
                  type="text"
                  required
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  className="w-full mt-1 px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-xs bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 uppercase">Sexo</label>
                  <select
                    value={formData.sexo}
                    onChange={(e) => setFormData({ ...formData, sexo: e.target.value })}
                    className="w-full mt-1 px-2.5 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-xs bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500 outline-none"
                  >
                    <option value="Hembra">Hembra</option>
                    <option value="Macho">Macho</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 uppercase">Raza</label>
                  <select
                    value={formData.raza}
                    onChange={(e) => setFormData({ ...formData, raza: e.target.value })}
                    className="w-full mt-1 px-2.5 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-xs bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500 outline-none"
                  >
                    {RAZAS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 uppercase">Fecha Nacimiento</label>
                <input
                  type="date"
                  required
                  value={formData.fechaNacimiento}
                  onChange={(e) => setFormData({ ...formData, fechaNacimiento: e.target.value })}
                  className="w-full mt-1 px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-xs bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 uppercase">Estado</label>
                <select
                  value={formData.estado}
                  onChange={(e) => setFormData({ ...formData, estado: e.target.value })}
                  className="w-full mt-1 px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-xs bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500 outline-none"
                >
                  {ESTADOS.map((est) => (
                    <option key={est} value={est}>
                      {est}
                    </option>
                  ))}
                </select>
              </div>

              <div className="pt-2 flex space-x-2">
                <button
                  type="button"
                  onClick={() => setModalAbierto(false)}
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
    </div>
  );
}