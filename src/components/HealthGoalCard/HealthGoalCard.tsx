import type { HealthGoal } from "../../data/categories";
import "./HealthGoalCard.css";

interface HealthGoalCardProps {
  goal: HealthGoal;
}

function HealthGoalCard({ goal }: HealthGoalCardProps) {
  return (
    <a
      href={`/shop/${goal.slug}`}
      className="health-goal-card"
    >
      <div className="health-goal-image-wrapper">
        <img
          src={goal.image}
          alt={goal.name}
          className="health-goal-image"
        />

        <div className="health-goal-overlay" />
      </div>

      <div className="health-goal-content">
        <h3>{goal.name}</h3>

        <p>{goal.description}</p>

        <span className="health-goal-link">
          Explore →
        </span>
      </div>
    </a>
  );
}

export default HealthGoalCard;