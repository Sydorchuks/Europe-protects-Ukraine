import About from "./components/About/About";
import Achievements from "./components/Achievements/Achievement";
import Contribute from "./components/Contribute/Contribute";
import Footer from "./components/Footer/Footer";
import HelpGallery from "./components/Gallery/HelpGallery";
import Generators from "./components/Generators/Generators";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Highlights from "./components/Highlights/Highlights";
import Partners from "./components/Partners/Partners";
import ProjectBackground from "./components/ProjectBackground/ProjectBackground";
import Supervisory from "./components/Supervisory/Supervisory";
import Team from "./components/Team/Team";

export default function App() {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Generators />
      <Achievements />
      <Contribute />
      <HelpGallery />
      <Supervisory />
      <Highlights />
      <ProjectBackground />
      <Team />
      <Partners />
      <Footer />
    </>
  )
}