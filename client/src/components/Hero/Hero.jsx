function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center mt-24 px-6">
      <h2 className="text-6xl font-extrabold text-gray-800">
        Discover College Events
      </h2>

      <p className="mt-6 text-xl text-gray-600 max-w-2xl">
        One platform to discover hackathons, workshops, cultural fests,
        sports, and competitions happening across your city.
      </p>

      <div className="mt-10 flex gap-5">
        <button className="px-8 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
          Explore Events
        </button>

        <button className="px-8 py-4 border border-blue-600 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white">
          Become Organizer
        </button>
      </div>
    </section>
  );
}

export default Hero;