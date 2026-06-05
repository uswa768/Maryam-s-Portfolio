import Header from "./components/Header";
import Hero from "./components/Hero";
import MarqueeTicker from "./components/MarqueeTicker";
import Stats from "./components/Stats";
import Services from "./components/Services";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground grain overflow-x-hidden relative">
      {/* Top progress line */}
      <div className="fixed top-0 left-0 right-0 h-[2px] bg-accent z-[60] origin-left" style={{ transform: "scaleX(0)" }} />

      <Header />
      <main>
        <Hero />
        <MarqueeTicker />
        <Stats />
        <Services />
        <Experience />
        <Education />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
