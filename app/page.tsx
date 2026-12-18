import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import WhatsAppButton from "./components/WhatsappButton";
import BackToTop from "./components/BackToTop";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />

     <div className="floating-stack">
        <BackToTop />
        <WhatsAppButton
          phoneNumber="918637408886"
          message="Hi, I'd like to know more"
        />
      </div>
    </main>
  );
}