import { trustPoints } from "../../data/trustPoints";
import TrustPointCard from "../TrustPointCard/TrustPointCard";
import "./TrustSection.css";

function TrustSection() {
  return (
    <section className="trust-section section">
      <div className="container">

        <div className="trust-section-header">
          <span className="section-eyebrow">
            WHY CHOOSE US
          </span>

          <h2 className="section-title">
            Thoughtful wellness,
            <span>from nature to you.</span>
          </h2>
        </div>

        <div className="trust-points-grid">
          {trustPoints.map((point) => (
            <TrustPointCard
              key={point.id}
              point={point}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default TrustSection;