import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SectionTransition } from "@/components/layout/section-transition";
import { HeroSection } from "@/components/sections/hero";
import { ProblemSolutionSection } from "@/components/sections/ProblemSolution";
import { WhyUsSection } from "@/components/sections/why-us";
// DoorsSection uses window.innerWidth — loaded client-only to prevent SSR mismatch
import { DoorsSectionClient as DoorsSection } from "@/components/sections/doors/client-wrapper";
import dynamic from "next/dynamic";

const CaseStudiesSection = dynamic(() => import("@/components/sections/case-studies").then(m => m.CaseStudiesSection));
const TestimonialsSection = dynamic(() => import("@/components/sections/testimonials").then(m => m.TestimonialsSection));
const HowItWorksSection = dynamic(() => import("@/components/sections/how-it-works").then(m => m.HowItWorksSection));
const FAQSection = dynamic(() => import("@/components/sections/faq").then(m => m.FAQSection));
const UnleashYourDreamSection = dynamic(() => import("@/components/sections/unleash-your-dream").then(m => m.UnleashYourDreamSection));
const NuroneFooterSection = dynamic(() => import("@/components/nurone-footer-section").then(m => m.NuroneFooterSection));

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="relative min-h-screen" style={{ background: "#000000" }}>
        <div
          className="overflow-hidden"
          style={{
            display: "flex",
            width: "100%",
            maxWidth: "1440px",
            padding: "0 80px 0 80px",
            flexDirection: "column",
            justifyContent: "flex-end",
            alignItems: "center",
            gap: "10px",
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            pointerEvents: "none",
            zIndex: 10,
          }}
        >
          <img
            src="/img/Group 698 (1) 1 (1).png"
            alt="Nurone decorative element"
            loading="lazy"
            style={{ width: "100%", height: "auto" }}
          />
        </div>
        <HeroSection />
        <ProblemSolutionSection />
        <SectionTransition from="#000000" to="#000000" />
        <WhyUsSection />
        <DoorsSection />
        <CaseStudiesSection />
        <TestimonialsSection />
        <SectionTransition from="#05050D" to="#000000" />
        <HowItWorksSection />
        <FAQSection />
      </main>

      <SectionTransition from="#05050D" to="#000000" />
      <UnleashYourDreamSection />
      <SectionTransition from="#000000" to="#000000" />
      <Footer />
      <SectionTransition from="#000000" to="#000000" />
      <NuroneFooterSection />
    </>
  );
}
