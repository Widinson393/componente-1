
// Recibe 'titulo' y 'descripcion' como parámetros para poder reutilizarse con distintos textos
function Card({ titulo, descripcion }) {
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '1.5rem',
      maxWidth: '300px',
      backgroundColor: 'white',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      textAlign: 'center'
    }}>
      <h3 style={{ color: '#0070f3', marginBottom: '0.5rem' }}>{titulo}</h3>
      <p style={{ color: '#555', fontSize: '0.95rem' }}>{descripcion}</p>
    </div>
  );
}

export default Card;