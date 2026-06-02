
function Hero() {
  return (
    <header style={{
      textAlign: 'center',
      padding: '4rem 2rem',
      backgroundColor: '#f4f6f9',
      color: '#333'
    }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
        ¡Bienvenidos a mi primera App en React!
      </h1>
      <p style={{ fontSize: '1.2rem', color: '#666', maxWidth: '600px', margin: '0 auto' }}>
        Esta es una landing page básica creada para demostrar el uso de componentes reutilizables y eventos dinámicos con JavaScript.
      </p>
    </header>
  );
}

export default Hero;