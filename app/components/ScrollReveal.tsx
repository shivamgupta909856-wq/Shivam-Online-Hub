"use client";

import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const targets = document.querySelectorAll<HTMLElement>([
      ".dl-hero-copy",
      ".dl-hero-visual",
      ".dl-facts",
      ".dl-section-head",
      ".dl-category-card",
      ".dl-how-section",
      ".dl-steps article",
      ".dl-updates-section",
      ".dl-faq-section",
      ".dl-help-banner",
      ".dl-disclaimer",
      ".v2-quick-strip",
      ".v2-section-heading",
      ".v2-service-search",
      ".v2-service-card",
      ".v2-highlight-card",
      ".v2-cta",
      ".v2-updates-wrap",
      ".hero-section",
      ".home-services",
      ".home-service-card",
      ".why-home-card",
      ".service-premium-card",
      ".service-detail-card",
      ".services-hero",
      ".services-grid",
      ".service-card",
      ".about-hero",
      ".about-card",
      ".about-services",
      ".why-us",
      ".contact-hero",
      ".contact-wrapper",
      ".contact-info-card",
      ".contact-form",
      ".services-cta"
    ].join(","));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -45px 0px"
    });

    targets.forEach((element, index) => {
      element.classList.add("scroll-reveal");
      if (index % 3 === 1) element.style.setProperty("--reveal-delay", "90ms");
      if (index % 3 === 2) element.style.setProperty("--reveal-delay", "170ms");
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
