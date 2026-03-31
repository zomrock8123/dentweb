import "./Testimonials.css";

const testimonials = [
  { name: "Ana P.", comment: "Excelente atención, muy profesionales!" },
  { name: "Luis M.", comment: "Mi sonrisa nunca se vio mejor, 100% recomendable." },
  { name: "Carla R.", comment: "El lugar es hermoso y el personal muy amable." },
];

<section className="testimonials">
  <div className="container">
    ...
  </div>
</section>

function Testimonials() {
  return (
    <section className="testimonials">
      <h2>Comentarios de nuestros clientes</h2>
      <div className="testimonial-cards">
        {testimonials.map((t, i) => (
          <div key={i} className="testimonial-card">
            <p>"{t.comment}"</p>
            <h4>- {t.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;