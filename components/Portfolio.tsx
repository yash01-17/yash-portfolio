"use client";

import { useEffect, useState } from "react";
import LoadingScreen from "./LoadingScreen";
import Navigation from "./Navigation";
import Cursor from "./Cursor";
import ParticleCanvas from "./ParticleCanvas";
import Hero from "./Hero";
import Counters from "./Counters";
import StyleSection from "./StyleSection";
import ToolsSection from "./ToolsSection";
import ExperienceSection from "./ExperienceSection";
import WorkingSection from "./WorkingSection";
import ProjectsSection from "./ProjectsSection";
import WorkSamples from "./WorkSamples";
import EducationSection from "./EducationSection";
import ContactSection from "./ContactSection";
import Footer from "./Footer";
import BackToTop from "./BackToTop";
import GalleryModal from "./GalleryModal";
import Toast from "./Toast";
import { useScrollReveal } from "@/lib/useScrollReveal";

export default function Portfolio() {
  const [loaded, setLoaded] = useState(false);
  useScrollReveal(loaded);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 1400);
    const fallback = setTimeout(() => setLoaded(true), 3000);
    return () => {
      clearTimeout(timer);
      clearTimeout(fallback);
    };
  }, []);

  return (
    <>
      <LoadingScreen hidden={loaded} />
      <div className="scroll-progress" aria-hidden="true">
        <div className="scroll-progress-fill" id="scroll-progress-fill" />
      </div>
      <Navigation />
      <Cursor />
      <ParticleCanvas />
      <div className="container">
        <Hero />
        <Counters />
        <StyleSection />
        <ToolsSection />
        <ExperienceSection />
        <WorkingSection />
        <ProjectsSection />
        <WorkSamples />
        <EducationSection />
        <ContactSection />
        <Footer />
      </div>
      <BackToTop />
      <GalleryModal />
      <Toast />
    </>
  );
}
