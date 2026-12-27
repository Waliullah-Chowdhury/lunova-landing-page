import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Trusted from "./components/Trusted";
import Orbit from "./components/Orbit";
import About from "./components/About";
import Features from "./components/Features";
import Stats from "./components/Stats";
import Pricing from "./components/Pricing";
import Journal from "./components/Journal";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen bg-black text-white">
      <Nav />
      <main>
        <Hero />
        <Trusted />
        <Orbit />
        <About />
        <Features />
        <Stats />
        <Pricing />
        <Journal />
      </main>
      <Footer />
    </div>
  );
}
