import { ThemeProvider } from "./themes/ThemeProvider";
import ThemeBackground from "./components/ThemeBackground";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Experience from "./components/sections/Experience";
import Projects from "./components/sections/Projects";
import Interests from "./components/sections/Interests";
import Contact from "./components/sections/Contact";

import "./styles/themes.css";
import "./styles/global.css";
import "./styles/arcticExpedition.css";

function App() {
  return (
    <ThemeProvider>
      <ThemeBackground />

      <div className="app-shell">
        <Navbar />

        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Interests />
          <Contact />
        </main>

        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
