function AISection() {
  const features = [
    {
      icon: "🤖",
      title: "AI Event Recommendations",
      description:
        "AI recommends events based on your interests, skills, and previous registrations.",
    },
    {
      icon: "✨",
      title: "AI Event Description",
      description:
        "Organizers can generate professional event descriptions in one click using AI.",
    },
    {
      icon: "📊",
      title: "AI Analytics",
      description:
        "Get insights about registrations, attendance, and event popularity.",
    },
    {
      icon: "🎯",
      title: "Smart Suggestions",
      description:
        "Students discover relevant hackathons, workshops, sports, and cultural events.",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center">
          🤖 AI Powered Features
        </h2>

        <p className="text-center mt-4 text-lg text-blue-100">
          Making college event discovery smarter than ever.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">

          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 hover:scale-105 transition duration-300"
            >
              <div className="text-5xl mb-5">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold">
                {feature.title}
              </h3>

              <p className="mt-4 text-blue-100">
                {feature.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default AISection;