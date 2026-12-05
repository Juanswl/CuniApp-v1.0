import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import BottomNav from './components/BottomNav';
import Dashboard from './components/Dashboard';
import Conejos from './components/Conejos';
import Reproduccion from './components/Reproduccion';
import Ajustes from './components/Ajustes';



import { useLocalStorage } from './hooks/useLocalStorage';
import { CONEJOS_INICIALES, REPRODUCCIONES_INICIALES } from './data/initialData';

export default function App() {
  const [tabActiva, setTabActiva] = useState('dashboard');
  const [modoOscuro, setModoOscuro] = useLocalStorage('cuniapp_tema_oscuro', false);

  const [conejos, setConejos] = useLocalStorage('cuniapp_conejos', CONEJOS_INICIALES);
  const [reproducciones, setReproducciones] = useLocalStorage(
    'cuniapp_reproducciones',
    REPRODUCCIONES_INICIALES
  );

  useEffect(() => {
    if (modoOscuro) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [modoOscuro]);

  const resetearDatos = () => {
    if (window.confirm('¿Seguro que deseas reiniciar todos los datos a los valores de prueba?')) {
      setConejos(CONEJOS_INICIALES);
      setReproducciones(REPRODUCCIONES_INICIALES);
      alert('Datos restablecidos correctamente.');
    }
  };

  return (
    <div className={`min-h-screen w-full ${modoOscuro ? 'dark bg-slate-950' : 'bg-slate-100'} transition-colors duration-200`}>
      {/* Contenedor a pantalla completa: flex-row en PC ocupando el 100% del ancho */}
      <div className="min-h-screen w-full flex flex-col md:flex-row bg-slate-50 dark:bg-slate-900 transition-colors">
        
        {/* Barra lateral fija en PC */}
        <Sidebar 
          tabActiva={tabActiva} 
          setTabActiva={setTabActiva}
          modoOscuro={modoOscuro}
          setModoOscuro={setModoOscuro}
        />

        {/* Área de trabajo a todo lo ancho de la pantalla */}
        <div className="flex-1 flex flex-col min-w-0 min-h-screen">
          <Header />

          {/* El contenido ahora usa todo el ancho disponible */}
          <main className="flex-1 p-4 md:p-8 overflow-y-auto w-full">
            {tabActiva === 'dashboard' && (
              <Dashboard conejos={conejos} reproducciones={reproducciones} />
            )}

            {tabActiva === 'conejos' && (
              <Conejos conejos={conejos} setConejos={setConejos} />
            )}

            {tabActiva === 'reproduccion' && (
              <Reproduccion
                conejos={conejos}
                reproducciones={reproducciones}
                setReproducciones={setReproducciones}
              />
            )}

            {tabActiva === 'ajustes' && (
              <Ajustes
                modoOscuro={modoOscuro}
                setModoOscuro={setModoOscuro}
                conejos={conejos}
                reproducciones={reproducciones}
                resetearDatos={resetearDatos}
              />
            )}
          </main>
        </div>

        {/* Solo se ve en móviles */}
        <BottomNav tabActiva={tabActiva} setTabActiva={setTabActiva} />
      </div>
    </div>
  );
}