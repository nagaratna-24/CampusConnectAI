function Stats() {
  const stats = [
    {
      number: "15+",
      title: "Colleges",
    },
    {
      number: "500+",
      title: "Events",
    },
    {
      number: "20K+",
      title: "Students",
    },
    {
      number: "95%",
      title: "Success Rate",
    },
  ];

  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 px-6">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg p-8 text-center hover:scale-105 transition duration-300"
          >
            <h2 className="text-5xl font-bold text-blue-600">
              {item.number}
            </h2>

            <p className="mt-3 text-gray-600 font-medium">
              {item.title}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stats;