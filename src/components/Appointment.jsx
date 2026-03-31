import "./Appointment.css";
import { useState } from "react";

function Appointment() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    treatment: "",
    date: "",
    message: ""
  });

  const treatments = [
    "Ortodoncia",
    "Blanqueamiento",
    "Limpieza",
    "Revisión general"
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

 const handleSubmit = (e) => {
  e.preventDefault();

  const message = `🦷 *AquaDental*

Hola, quiero agendar una cita:

👤 Nombre: ${formData.name}
📞 Teléfono: ${formData.phone}
💎 Tratamiento: ${formData.treatment}
📅 Fecha: ${formData.date}
📝 Mensaje: ${formData.message}`;

  const url = `https://wa.me/524432191862?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
};

  return (
    <section className="appointment" id="appointment">
      <div className="container">
        <h2>Agendar Cita</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Nombre completo"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Teléfono / Celular"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <select
            name="treatment"
            value={formData.treatment}
            onChange={handleChange}
            required
          >
            <option value="">Selecciona el tratamiento</option>
            {treatments.map((t, i) => (
              <option key={i} value={t}>{t}</option>
            ))}
          </select>

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Mensaje adicional (opcional)"
            value={formData.message}
            onChange={handleChange}
          />

          <button type="submit">Agendar cita</button>
        </form>
      </div>
    </section>
  );
}

export default Appointment;