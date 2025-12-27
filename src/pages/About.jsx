import { aboutInfo } from "../mock/mock";
import "../App.css";

export default function About() {
  return (
    <section className="about" id="about">
      <h2>Biz haqimizda</h2>

      <p className="about-description">
        {aboutInfo.description}
      </p>

      <div className="about-values">
        {aboutInfo.values.map((value, index) => (
          <div className="about-card" key={index}>
            <h3>{value.title}</h3>
            <p>{value.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}