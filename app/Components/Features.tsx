import React from "react";

const featuresData = [
  {
    title: "Chemical free",
    desc: "Made with 100% natural products for personal care.",
    icon: "⚡",
  },
  {
    title: "Gradual grow rather Than Instant",
    desc: "Gradual glow come with long lasting effects and proving harmless effects",
    icon: "📱",
  },
  {
    title: "Permanent Growth",
    desc: "Chemical Products do not maintain Sustainability whereas Natural Products last a longer time.",
    icon: "🚀",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-24 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading as per Task Description [cite: 19] */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-slate-800">
          Our Core Features
        </h2>

        {/* Requirements: 3-4 cards/boxes  */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuresData.map((item, index) => (
            <div
              key={index}
              className="bg-white p-10 rounded-2xl border border-slate-100 feature-card-hover"
            >
              {/* Requirement: Icons from FontAwesome or Flaticon [cite: 22] */}
              <div className="text-4xl mb-6 bg-slate-50 w-16 h-16 flex items-center justify-center rounded-xl">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 text-slate-900">
                {item.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
