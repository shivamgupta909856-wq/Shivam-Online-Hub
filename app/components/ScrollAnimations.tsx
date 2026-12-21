"use client";

import { useEffect } from "react";

export default function ScrollAnimations() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) return;

    document.body.classList.add("soh-motion-ready");

    const targets = document.querySelectorAll<HTMLElement>(
      ".home-services, .why-home, .about-education, .about-hub, .about-why, .services-container, .contact-container, .home-cta, .services-cta, .contact-cta, .home-service-card, .why-home-card, .service-premium-card, .about-info-card, .education-card, .contact-info-card, .contact-form-card, .section-heading, .about-section-title, .premium-services-section, .premium-trust-section, .premium-cta-section, .premium-service-card, .premium-trust-list article, .soh-about-hero, .soh-founder-section, .soh-about-story, .soh-education-section, .soh-about-cta, .soh-education-grid article, .contact-hero, .contact-info-card, .contact-form-card"
    );

    targets.forEach((element, index) => {
      element.classList.add("soh-reveal");
      if (element.matches(".home-service-card, .why-home-card, .service-premium-card, .about-info-card, .education-card, .contact-info-card, .premium-service-card, .premium-trust-list article, .soh-education-grid article")) {
        element.style.setProperty("--soh-reveal-delay", `${(index % 4) * 85}ms`);
      }
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("soh-revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -45px 0px" });

    targets.forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      document.body.classList.remove("soh-motion-ready");
    };
  }, []);

  return null;
}
