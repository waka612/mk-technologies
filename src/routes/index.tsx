import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/site/about";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Services } from "@/components/site/services";
import { Work } from "@/components/site/work";

const title = "MK Technologies — Websites for Your Business";
const description =
  "We build clean, modern websites that help people find your business and contact you.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="scroll-progress-track" aria-hidden="true">
      <div className="scroll-progress-fill" style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}

function ParallaxFallback() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const supportsNative =
      typeof CSS !== "undefined" &&
      CSS.supports("animation-timeline: scroll(root block)") &&
      CSS.supports("animation-timeline: view()");

    if (reducedMotion.matches || supportsNative) return;

    const layers = Array.from(
      document.querySelectorAll<HTMLElement>(".parallax-hero, .parallax-view"),
    );
    let frame = 0;

    const getShift = (element: HTMLElement) => {
      if (element.classList.contains("parallax-back")) {
        return window.innerWidth >= 640 ? 150 : 90;
      }
      if (element.classList.contains("parallax-mid")) {
        return window.innerWidth >= 640 ? 88 : 54;
      }
      if (element.classList.contains("parallax-front")) {
        return window.innerWidth >= 640 ? -118 : -68;
      }
      return window.innerWidth >= 640 ? 170 : 110;
    };

    const update = () => {
      frame = 0;
      if (reducedMotion.matches) {
        layers.forEach((element) => element.style.removeProperty("translate"));
        return;
      }
      const viewport = window.innerHeight || 1;
      for (const element of layers) {
        const shift = getShift(element);
        let offset = 0;

        if (element.classList.contains("parallax-hero")) {
          const progress = Math.min(1, Math.max(0, window.scrollY / viewport));
          offset = shift * progress;
        } else {
          const rect = element.getBoundingClientRect();
          const progress = Math.min(
            1,
            Math.max(0, (viewport - rect.top) / (viewport + rect.height)),
          );
          offset = shift * (progress * 2 - 1);
        }

        element.style.translate = `0 ${offset.toFixed(1)}px`;
      }
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    reducedMotion.addEventListener("change", schedule);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reducedMotion.removeEventListener("change", schedule);
      layers.forEach((element) => {
        element.style.removeProperty("translate");
      });
    };
  }, []);

  return null;
}

function Index() {
  return (
    <>
      <ParallaxFallback />
      <ScrollProgress />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="site-main">
        <Hero />
        <Services />
        <Work />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
