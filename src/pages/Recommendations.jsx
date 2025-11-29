import "./Recommendations.css";
import { Lightbulb, Wrench, Ruler } from "lucide-react";

export default function Recommendations() {
  const ideas = [
    {
      title: "Bathroom Upgrade",
      desc: "Improve tiles, fittings & lighting",
      icon: <Wrench size={40} color="#2563eb" />,
    },
    {
      title: "Garden Landscaping",
      desc: "Increase exterior beauty",
      icon: <Ruler size={40} color="#10b981" />,
    },
    {
      title: "Smart Lighting",
      desc: "Save power + improve ambiance",
      icon: <Lightbulb size={40} color="#facc15" />,
    },
  ];

  return (
    <div className="recommend-page">
      <h1>Recommended Improvements</h1>

      <div className="recommend-list">
        {ideas.map((item, i) => (
          <div className="recommend-card" key={i}>
            {item.icon}
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
