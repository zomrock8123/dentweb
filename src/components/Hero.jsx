import { useState, useEffect } from "react";
import "./Hero.css";

const images = [
  "https://faceclinic.es/wp-content/uploads/2024/08/odontologia-conservadora.jpeg",
  "https://ortodonciaourense.com/wp-content/uploads/2020/06/Diseno-sin-titulo.png",
  "https://images.unsplash.com/photo-1629909613654-28e377c37b09"
];

<section className="hero">
  <div className="container">
    <div className="hero-content">
      ...
    </div>
  </div>
</section>

function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero">
      {images.map((img, i) => (
        <div
          key={i}
          className={`hero-slide ${i === index ? "active" : ""}`}
          style={{ backgroundImage: `url(${img})` }}
        />
      ))}

      <div className="hero-content">
        <h1>Más de 20 años creando sonrisas</h1>
        <p>Ortodoncia profesional con atención de calidad</p>

        <div className="hero-buttons">
          <a href="#tratamientos" className="btn-primary">
            Ver tratamientos
          </a>
          <a
            href="https://wa.me/521XXXXXXXXXX"
            className="btn-secondary"
          >
            Agendar cita
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;