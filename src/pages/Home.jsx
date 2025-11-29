import "./Home.css";
import { Sun, Paintbrush, UtensilsCrossed } from "lucide-react";

export default function Home() {
  const cards = [
    {
      title: "Modular Kitchen",
      desc: "Improve layout and storage",
      cost: "₹20K – ₹80K",
      icon: <UtensilsCrossed size={40} color="#3b82f6" />,
    },
    {
      title: "Solar Panels",
      desc: "Reduce electricity bills",
      cost: "₹15K – ₹30K",
      icon: <Sun size={40} color="#facc15" />,
    },
    {
      title: "Painting & Lighting",
      desc: "Brighten interiors affordably",
      cost: "₹20K – ₹60K",
      icon: <Paintbrush size={40} color="#ec4899" />,
    },
  ];

  return (
    <div className="home">
      <section className="hero">
        <h1>Enhance your home's value with smart recommendations.</h1>
        <p>Smart ideas that increase appeal and resale value.</p>
      </section>

      <section className="recommendations">
        <h2>Featured Recommendations</h2>

        <div className="card-container">
          {cards.map((card, index) => (
            <div className="card" key={index}>
              <div className="icon">{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
              <span className="cost">{card.cost}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
