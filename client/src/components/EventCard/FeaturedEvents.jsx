function FeaturedEvents() {
  const events = [
    {
      title: "AI Hackathon",
      college: "RV College of Engineering",
      date: "10 Aug 2026",
      participants: "350+",
      fee: "FREE",
      emoji: "🤖",
    },
    {
      title: "Dance Fest",
      college: "PES University",
      date: "15 Aug 2026",
      participants: "500+",
      fee: "$5",
      emoji: "💃",
    },
    {
      title: "Coding Challenge",
      college: "MS Ramaiah Institute",
      date: "22 Aug 2026",
      participants: "400+",
      fee: "FREE",
      emoji: "💻",
    },
    {
      title: "Music Night",
      college: "Christ University",
      date: "28 Aug 2026",
      participants: "700+",
      fee: "$3",
      emoji: "🎵",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center mb-4">
          🔥 Featured Events
        </h2>

        <p className="text-center text-gray-500 mb-12">
          Explore trending college events happening across your city.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {events.map((event, index) => (
            <div
              key={index}
              className="rounded-3xl shadow-xl p-6 hover:shadow-2xl hover:-translate-y-2 transition duration-300 border"
            >
              <div className="text-5xl mb-4">
                {event.emoji}
              </div>

              <h3 className="text-2xl font-bold mb-3">
                {event.title}
              </h3>

              <p className="text-gray-600">
                📍 {event.college}
              </p>

              <p className="text-gray-600 mt-2">
                📅 {event.date}
              </p>

              <p className="text-gray-600 mt-2">
                👥 {event.participants} Participants
              </p>

              <p className="text-blue-600 font-bold mt-3">
                💰 {event.fee}
              </p>

              <button className="mt-6 w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700">
                Register Now
              </button>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default FeaturedEvents;