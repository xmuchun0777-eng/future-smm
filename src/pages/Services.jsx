import { services } from "../mock/mock";
import "../App.css";

export default function Services() {
  return (
    <section className="services" id="services">
      <h2>Xizmatlarimiz</h2>

      <div className="services-grid">
        {services.map((service) => (
          <div className="service-card" key={service.id}>
            <h3>{service.title}</h3>
            <p>{service.description}</p>

            <ul>
              {service.benefits.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <div className="for-who">
              Kimlar uchun: {service.forWho}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}