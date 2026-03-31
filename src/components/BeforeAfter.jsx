import "./BeforeAfter.css";

function BeforeAfter() {
  return (
    <section className="before-after">
      <div className="container">
        <h2>Resultados Reales</h2>

        <div className="ba-grid">

          <div className="ba-card">
            <img src="https://via.placeholder.com/300x200" />
            <p>Antes</p>
          </div>

          <div className="ba-card">
            <img src="https://via.placeholder.com/300x200" />
            <p>Después</p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default BeforeAfter;