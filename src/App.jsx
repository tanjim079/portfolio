import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SectionWrapper from './components/SectionWrapper';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Skills from './pages/Skills';
import Experience from './pages/Experience';
import Education from './pages/Education';
import Achievements from './pages/Achievements';
import Contact from './pages/Contact';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Home />
        <SectionWrapper id="about" title="About" divider={false}>
          <About />
        </SectionWrapper>
        <SectionWrapper id="experience" title="Experience">
          <Experience />
        </SectionWrapper>
        <SectionWrapper id="projects" title="Projects">
          <Projects />
        </SectionWrapper>
        <SectionWrapper id="skills" title="Skills">
          <Skills />
        </SectionWrapper>
        <SectionWrapper id="education" title="Education">
          <Education />
        </SectionWrapper>
        <SectionWrapper id="achievements" title="Achievements">
          <Achievements />
        </SectionWrapper>
        <SectionWrapper id="contact" title="Contact">
          <Contact />
        </SectionWrapper>
      </main>
      <Footer />
    </>
  );
}

export default App;
