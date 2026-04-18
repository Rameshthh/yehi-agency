import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import LogoBar from "@/components/LogoBar";
import PainPoints from "@/components/PainPoints";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Process from "@/components/Process";
import Testimonial from "@/components/Testimonial";
import About from "@/components/About";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <LogoBar />
      <PainPoints />
      <Services />
      <Work />
      <Process />
      <Testimonial />
      <About />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
