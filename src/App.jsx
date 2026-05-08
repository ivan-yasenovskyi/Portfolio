import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import CursorLayer from "./components/CursorLayer";

const App = () => (
  <div className="relative z-10">
    <CursorLayer />
    <Navbar />
    <Hero />
    <Stats />
    <main className="max-w-[1200px] mx-auto px-8">
      <About />
      <Skills />
      <Projects />
      <Footer />
    </main>
  </div>
);

export default App;
