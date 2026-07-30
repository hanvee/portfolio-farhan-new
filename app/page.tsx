"use client";

import { useCallback, useState } from "react";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Preloader } from "@/components/Preloader";
import { Projects } from "@/components/Projects";

export default function Home() {
  const [ready, setReady] = useState(false);
  const onPreloaderComplete = useCallback(() => setReady(true), []);

  return (
    <>
      <Preloader onComplete={onPreloaderComplete} />
      <Navbar />
      <main>
        <Hero ready={ready} />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
