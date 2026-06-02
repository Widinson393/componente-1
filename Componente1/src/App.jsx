import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Card from './components/Card';
import Footer from './components/Footer';

function App() {
  // EXPLICACIÓN PARA EL PROFESOR: Usamos el estado (useState) 
  // para saber si el "Modo Oscuro" está activado (true) o desactivado (false).
  const [modoOscuro, setModoOscuro] = useState(false);

  // Función que se ejecuta cuando haces clic en el botón
  const cambiarModo = () => {
    setModoOscuro(!modoOscuro); // Cambia de true a false, o viceversa
  };

  // Estilos que cambian dinámicamente según el estado
  const estilosContenedor = {
    padding: '3rem 2rem',
    backgroundColor: modoOscuro ? '#1a1a1a' : '#ffffff',
    color: modoOscuro ? '#ffffff' : '#000000',
    transition: 'background-color 0.3s ease, color 0.3s ease',
    flexGrow: 1
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* 1. Navbar */}
      <Navbar />

      {/* 2. Hero */}
      <Hero />

      {/* Sección Interactiva (Eventos y JavaScript) */}
      <div style={estilosContenedor}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          {/* BOTÓN CON EVENTO onClick: Llama a la función cambiarModo */}
          <button 
            onClick={cambiarModo} 
            style={{
              padding: '10px 20px',
              fontSize: '1rem',
              cursor: 'pointer',
              backgroundColor: modoOscuro ? '#ffffff' : '#0070f3',
              color: modoOscuro ? '#000000' : '#ffffff',
              border: 'none',
              borderRadius: '5px',
              fontWeight: 'bold'
            }}
          >
            {modoOscuro ? '☀️ Activar Modo Claro' : '🌙 Activar Modo Oscuro'}
          </button>
        </div>

        {/* 3. Sección de Tarjetas Reutilizables */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '20px', 
          flexWrap: 'wrap' 
        }}>
          <Card 
            titulo="Componentes" 
            descripcion="Bloques de código independientes y reutilizables para construir la interfaz." 
          />
          <Card 
            titulo="Eventos" 
            descripcion="Acciones del usuario (como onClick) controladas mediante funciones de JavaScript." 
          />
          <Card 
            titulo="Estado (Props)" 
            descripcion="Permite que los componentes reaccionen y cambien su información de forma dinámica." 
          />
        </div>
      </div>

      {/* 4. Footer */}
      <Footer />
    </div>
  );
}

export default App;