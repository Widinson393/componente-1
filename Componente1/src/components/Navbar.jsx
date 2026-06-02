
function Navbar() {
  return (
    <nav style={{
      display: 'flex', 
      justifyContent: 'space-between', 
      padding: '1rem 2rem', 
      backgroundColor: '#282c34', 
      color: 'white'
    }}>
      <h2>MiSitio</h2>
      <ul style={{ display: 'flex', listStyle: 'none', gap: '15px', margin: 0 }}>
        <li>Inicio</li>
        <li>Servicios</li>
        <li>Contacto</li>
      </ul>
    </nav>
  );
}

export default Navbar;