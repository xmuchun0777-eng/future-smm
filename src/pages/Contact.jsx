import { contactInfo } from "../mock/mock";
import "../App.css";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <h2>Aloqa</h2>

      <div className="contact-grid">

        <div className="contact-card">
          <h3>📸 Instagram</h3>
          <a
            href={contactInfo.instagram}
            target="_blank"
            rel="noreferrer"
          >
            Instagram profil
          </a>
        </div>

        <div className="contact-card">
          <h3>✈️ Telegram</h3>
          <a
            href={contactInfo.telegram}
            target="_blank"
            rel="noreferrer"
          >
            Telegram yozish
          </a>
        </div>

      </div>
    </section>
  );
}