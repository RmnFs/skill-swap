const HowItWorks = () => {
  const steps = [
    {
      id: 1,
      title: "1. Create Account",
      desc: "Sign up easily using your email or Google account to access all features.",
      icon: "👤",
    },
    {
      id: 2,
      title: "2. Browse Local Skills",
      desc: "Explore dozens of skills offered by people near you — from language and guitar to fitness.",
      icon: "🔍",
    },
    {
      id: 3,
      title: "3. Book a Session",
      desc: "Choose a skill, view details, and book your learning session instantly through the platform.",
      icon: "📅",
    },
    {
      id: 4,
      title: "4. Share Your Skills",
      desc: "Offer a skill you’re good at! Help others learn and earn through sharing your knowledge.",
      icon: "💡",
    },
  ];

  return (
    <section className="py-20 bg-base-100" data-aos="fade-up" data-aos-duration="1000">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          How It Works
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div 
              key={step.id}
              className="border border-accent card bg-base-100 shadow-md p-6 text-center hover:scale-105 transition"
              data-aos="zoom-in"
              data-aos-delay={step.id * 100}
            >
              <div className="text-5xl mb-4">{step.icon}</div>
              <h3 className="text-lg md:text-xl font-semibold">{step.title}</h3>
              <p className="text-base-500 text-sm mt-2">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;