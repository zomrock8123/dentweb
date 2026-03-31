import "./Location.css";

function Location() {
  return (
    <section className="location" id="location">
      <div className="container">
        <h2>Ubicación</h2>

        <div className="map-container">
          <iframe
            src="https://www.google.com/maps?q=Morelia,Michoacan&z=15&output=embed"
            title="Ubicación clínica"
            loading="lazy"
          ></iframe>
        </div>

        <a
          href="https://maps.app.goo.gl/452JEVRmvriRm2Yg6"
          target="_blank"
          rel="noopener noreferrer"
          className="map-btn"
        >
          Ver en Google Maps
        </a>
      </div>
    </section>
  );
}

export default Location;