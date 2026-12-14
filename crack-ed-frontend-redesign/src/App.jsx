import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AdmissionStrip from "./components/AdmissionStrip";
import About from "./components/About";
import CareerGrowth from "./components/CareerGrowth";
import TrainingJourney from "./components/TrainingJourney";
import ClassroomTraining from "./components/ClassroomTraining";
import TrackGrowth from "./components/TrackGrowth";
import Eligibility from "./components/Eligibility";
import Certification from "./components/Certification";
import EnrollmentProcess from "./components/EnrollmentProcess";
import ProgramFee from "./components/ProgramFee";
import HaveQuestionsBanner from "./components/HaveQuestionsBanner";
import Footer from "./components/Footer";
import StickyMobileIcon from "./components/StickyMobileIcon";

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#1E1E1E]">
      <Navbar />
      {/* Sentinel for navbar scroll background: when this leaves the viewport, navbar gets a light background */}
      <div id="navbar-scroll-sentinel" className="h-px w-full pointer-events-none" aria-hidden="true" />
      <Hero />
      <AdmissionStrip />
      <About />
      <CareerGrowth />
      <TrainingJourney />
      <ClassroomTraining />
      <TrackGrowth />
      <Eligibility />
      <Certification />
      <EnrollmentProcess />
      <ProgramFee />
      <HaveQuestionsBanner />
      <Footer />
      <StickyMobileIcon />
    </div>
  );
}
