
function Footer() {
  return (
    <footer style={{
      textAlign: 'center',
      padding: '1.5rem',
      backgroundColor: '#282c34',
      color: 'white',
      marginTop: 'auto'
    }}>
      <p style={{ margin: 0, fontSize: '0.9rem' }}>
        &copy; {new Date().getFullYear()} MiSitio Web. Todos los derechos reservados.
      </p>
    </footer>
  );
}

export default Footer;