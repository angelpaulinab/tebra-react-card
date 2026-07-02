import "./EHRCard.css";
import image from "../assets/ehr_image.png";

const features = [
  "Complete patient history",
  "AI-generated clinical notes",
  "Electronic prescriptions",
  "Telehealth",
  "Provider scheduling",
  "Electronic labs",
  "MACRA/MIPS support",
];

export default function EHRCard() {
  return (
    <section className="ehr-card">
      <div className="ehr-left">
        <div className="heading">
          <div className="icon">
            <img src="/stethoscope.svg" alt="🩺" />
          </div>

          <h2>EHR</h2>
        </div>

        <p className="description">
          At the heart of Tebra's platform is a cloud-based EHR that streamlines
          clinical documentation, helping you chart faster and more accurately.
          With AI Note Assist, your notes practically write themselves, freeing
          you up to focus on patient care.
        </p>

        <ul className="feature-list">
          {features.map((item) => (
            <li key={item}>
              <span className="check">✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <button className="learn-btn">Learn More</button>
      </div>

      <div className="ehr-right">
        <div className="image-box">
          <img src={image} alt="EHR" />

        </div>
      </div>
    </section>
  );
}