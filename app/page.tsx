import Orbs from "@/components/Orbs";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Orbs />  {/* This component renders the decorative orbs in the background */}
      <Navbar /> {/* This component renders the navigation bar at the top of the page */}
      <Hero />  {/* This component renders the hero section with the user's name, role, tagline, and action buttons */}
      <Projects /> {/* This component renders the projects section */}
      <Skills /> {/* This component renders the skills section */}
      <About /> {/* This component renders the about section */}
      <Contact /> {/* This component renders the contact section */}
      <Footer /> {/* This component renders the footer with links and contact information */}
    </>
  );
}