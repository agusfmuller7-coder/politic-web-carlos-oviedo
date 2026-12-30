import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Bio from "./components/Bio";
import Valores from "./components/Valores";
import Hechos from "./components/Hechos";
import Testimonios from "./components/Testimonios";
import Propuestas from "./components/Propuestas";
import Participacion from "./components/Participacion";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Bio />
      <Valores />
      <Hechos />
      <Testimonios />
      <Propuestas />
      <Participacion />
      <Footer />
    </>
  );
}
