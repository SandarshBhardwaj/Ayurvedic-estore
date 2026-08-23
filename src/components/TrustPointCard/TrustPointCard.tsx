import {
  Leaf,
  FlaskConical,
  ShieldCheck,
  Heart,
} from "lucide-react";
import type { TrustPoint } from "../../data/trustPoints";
import "./TrustPointCard.css";

interface TrustPointCardProps {
  point: TrustPoint;
}

function TrustPointCard({ point }: TrustPointCardProps) {
  const icons = {
    leaf: Leaf,
    flask: FlaskConical,
    shield: ShieldCheck,
    heart: Heart,
  };

  const Icon = icons[point.icon as keyof typeof icons];

  return (
    <div className="trust-point-card">
      <div className="trust-point-icon">
        <Icon size={24} strokeWidth={1.5} />
      </div>

      <h3>{point.title}</h3>

      <p>{point.description}</p>
    </div>
  );
}

export default TrustPointCard;