import { healthGoals } from "../../data/categories";
import HealthGoalCard from "../HealthGoalCard/HealthGoalCard";
import "./HealthGoals.css";

function HealthGoals() {
  return (
    <section className="health-goals section">
      <div className="container">

        <div className="health-goals-header">
          <div>
            <span className="section-eyebrow">
              FIND YOUR WELLNESS
            </span>

            <h2 className="section-title">
              Shop by Health Goal
            </h2>
          </div>

          <p className="health-goals-intro">
            Explore wellness solutions designed around
            the areas that matter most to you.
          </p>
        </div>

        <div className="health-goals-grid">
          {healthGoals.map((goal) => (
            <HealthGoalCard
              key={goal.id}
              goal={goal}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default HealthGoals;