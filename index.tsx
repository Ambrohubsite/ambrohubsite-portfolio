import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { CinematicIntro } from "@/components/portfolio/CinematicIntro";
import { Header } from "@/components/portfolio/Header";
import { Hero } from "@/components/portfolio/Hero";
import { Expertise } from "@/components/portfolio/Expertise";
import { About } from "@/components/portfolio/About";
import { FeaturedWork } from "@/components/portfolio/FeaturedWork";
import { AutomationShowcase } from "@/components/portfolio/AutomationShowcase";
import { Services } from "@/components/portfolio/Services";
import { Process } from "@/components/portfolio/Process";
import { FunnelFinder, type FunnelAnswers } from "@/components/portfolio/FunnelFinder";
import { Results } from "@/components/portfolio/Results";
import { FinalCTA } from "@/components/portfolio/FinalCTA";
import { Footer } from "@/components/portfolio/Footer";
import { Contact } from "@/components/portfolio/Contact";
import { Booking } from "@/components/portfolio/Booking";
import { GlitterBackground } from "@/components/portfolio/GlitterBackground";
import { ScrollProgress } from "@/components/portfolio/ScrollProgress";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AMBROHUB — GoHighLevel Funnel & Automation Specialist" },
      {
        name: "description",
        content:
          "AMBROHUB — GoHighLevel specialist building high-converting funnels, professional websites, and automated systems that turn clicks into clients.",
      },
      {
        property: "og:title",
        content: "AMBROHUB — GoHighLevel Specialist & Automation Expert",
      },
      {
        property: "og:description",
        content:
          "AMBROHUB — GoHighLevel specialist | Funnel builder | Automation expert. Cinematic interactive portfolio.",
      },
      {
        property: "og:image",
        content:
          "https://vibe.filesafe.space/1796743835668928173/attachments/9f37bdc9-e305-4e69-beb5-771087bba55d.png",
      },
      {
        name: "twitter:image",
        content:
          "https://vibe.filesafe.space/1796743835668928173/attachments/9f37bdc9-e305-4e69-beb5-771087bba55d.png",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [entered, setEntered] = useState(false);
  const [funnelAnswers, setFunnelAnswers] = useState<FunnelAnswers>({});
  const [automationId, setAutomationId] = useState<string>("workflows-architecture");
  // Bumped only when a project modal asks to jump to the automation section,
  // so the showcase's own auto-rotation never hijacks the scroll position.
  const [automationScrollRequest, setAutomationScrollRequest] = useState(0);

  // Prevent the browser from restoring a previous scroll position when the
  // intro finishes — we always want to land on the hero (top of page).
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    return () => {
      if ("scrollRestoration" in history) history.scrollRestoration = "auto";
    };
  }, []);

  // Lock scroll while the cinematic intro is on screen.
  useEffect(() => {
    if (!entered) {
      document.body.style.overflow = "hidden";
      return;
    }
    document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [entered]);

  // Once the hero mounts, force the viewport to the very top so visitors
  // always land on the hero section — never a stale scroll position.
  useEffect(() => {
    if (!entered) return;
    window.scrollTo(0, 0);
    const raf = requestAnimationFrame(() => window.scrollTo(0, 0));
    const t = window.setTimeout(() => window.scrollTo(0, 0), 60);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t);
    };
  }, [entered]);

  function handleEnter() {
    document.body.style.overflow = "";
    setEntered(true);
  }

  if (!entered) {
    return <CinematicIntro onEnter={handleEnter} />;
  }

  return (
    <div id="top" className="relative w-full">
      <GlitterBackground />
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Expertise />
        <About />
        <FeaturedWork
          onSeeAutomation={(id) => {
            setAutomationId(id);
            setAutomationScrollRequest((n) => n + 1);
          }}
        />
        <AutomationShowcase
          activeId={automationId}
          setActiveId={setAutomationId}
          scrollRequest={automationScrollRequest}
        />
        <Services />
        <Process />
        <FunnelFinder
          answers={funnelAnswers}
          onAnswer={(key, value) => setFunnelAnswers((a) => ({ ...a, [key]: value }))}
          onReset={() => setFunnelAnswers({})}
        />
        <Results />
        <FinalCTA>
          <Booking />
          <Contact funnelAnswers={funnelAnswers} />
        </FinalCTA>
      </main>
      <Footer onReplayIntro={() => setEntered(false)} />
    </div>
  );
}
