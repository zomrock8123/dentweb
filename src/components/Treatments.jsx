import "./Treatments.css";

const treatments = [
  { title: "Ortodoncia", desc: "Alinea tus dientes con brackets o invisalign", icon: "🦷" },
  { title: "Blanqueamiento", desc: "Dientes más blancos y radiantes", icon: "✨" },
  { title: "Limpieza", desc: "Elimina placa y mantiene tu salud dental", icon: "🪥" },
  { title: "Revisión general", desc: "Chequeo completo cada 6 meses", icon: "🩺" },
];

<section className="treatments">
  <div className="container">
    <h2>...</h2>
    <div className="cards">...</div>
  </div>
</section>

function Treatments() {
  return (
    <section className="treatments" id="tratamientos">
      <h2>Nuestros Tratamientos</h2>
      <div className="cards">
        {treatments.map((t, i) => (
          <div key={i} className="card">
            <div className="icon">{t.icon}</div>
            <h3>{t.title}</h3>
            <p>{t.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Treatments;