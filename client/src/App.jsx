import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Stats from "./components/Stats/Stats";
import FeaturedEvents from "./components/EventCard/FeaturedEvents";
import AISection from "./components/AISection/AISection";

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Stats />
      <FeaturedEvents />
      <AISection />
    </div>
  );
}

export default App;