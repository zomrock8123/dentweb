import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">

        {/* IZQUIERDA */}
        <div className="nav-left">
          <h2>Dra. Claudia Ramírez Beltrán</h2>
        </div>

        {/* CENTRO */}
        <div className="nav-center">
          <img src="https://via.placeholder.com/80" alt="logo" />
        </div>

        {/* DERECHA */}
        <div className="nav-right">
          <a href="#tratamientos">Tratamientos</a>
          <a href="#appointment">Citas</a>

          <a
            href="https://wa.me/524432191862?text=Hola%20quiero%20agendar%20una%20cita"
            className="whatsapp-btn"
          >
            WhatsApp
          </a>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;