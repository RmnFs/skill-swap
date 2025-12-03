
//ExtraSection
const WhyChooseUs = () => {
  const reasons = [
    {
      icon: "🤝",
      title: "Community First",
      desc: "Connect with real people nearby who share a passion for learning and teaching.",
    },
    {
      icon: "🎯",
      title: "Targeted Skills",
      desc: "Find exactly the skill you want to learn — from music to coding and beyond.",
    },
    {
      icon: "🕐",
      title: "Flexible Sessions",
      desc: "Book sessions that fit your schedule with flexible timings and pricing.",
    },
    {
      icon: "⭐",
      title: "Trusted Ratings",
      desc: "Every provider is community‑rated, ensuring a safe and quality experience.",
    },
  ];

  return (
    <section
      className="py-20 bg-base-200"
      data-aos="fade-up"
      data-aos-duration="1000"
    >
      <div className="max-w-6xl mx-auto text-center px-4">
        <h2 className="text-3xl font-bold mb-12">Why Choose SkillSwap?</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((r) => (
            <div
              key={r.title}
              className="card bg-base-100 shadow-md p-6 hover:scale-105 transition"
              data-aos="zoom-in"
              data-aos-delay="100"
            >
              <div className="text-5xl mb-3">{r.icon}</div>
              <h3 className="text-lg font-semibold mb-2">{r.title}</h3>
              <p className="text-base-500 text-sm">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;