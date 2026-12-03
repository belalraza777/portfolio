import Background from "@/components/Background";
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
      <Background />  {/* This component renders the background of the page, which may include visual elements or effects that enhance the overall design and user experience. */}
      <div className="relative z-10"> 
        <Navbar />   {/* This component renders the navigation bar, which typically includes links to different sections of the website, allowing users to easily navigate through the content. */}
        <Hero />     {/* This component renders the hero section, which is usually the first section of the page that captures the user's attention with a prominent message or call to action. */}
        <Projects /> {/* This component renders the projects section, which showcases various projects or works, providing details and possibly links to view them in more depth. */}
        <Skills />   {/* This component renders the skills section, which highlights the user's abilities, expertise, or technologies they are proficient in, often presented in a visually appealing manner. */}
        <About />    {/* This component renders the about section, which provides information about the user or organization, including background, mission, values, or personal story. */}
        <Contact />  {/* This component renders the contact section, which typically includes a form or contact information, allowing users to get in touch with the user or organization for inquiries or collaborations. */}
        <Footer />   {/* This component renders the footer section, which usually contains additional navigation links, copyright information, social media links, or other relevant details at the bottom of the page. */}
      </div>
    </>
  );
}