"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { business } from "@/lib/business";

/**
 * Sticky bottom bar on phones. The nav's consultation button is hidden behind
 * the hamburger on mobile, so this keeps "Call" and "Free Consultation" one tap
 * away on every page. Hidden at the top of the page (the hero already has both)
 * and while the consultation form itself is on screen.
 */
export default function MobileCtaBar() {
  const [pastTop, setPastTop] = useState(false);
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastTop(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const form = document.getElementById("consultation");
    let io: IntersectionObserver | undefined;
    if (form) {
      io = new IntersectionObserver(([e]) => setFormVisible(e.isIntersecting), { threshold: 0.15 });
      io.observe(form);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, []);

  const show = pastTop && !formVisible;

  const goToForm = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const form = document.getElementById("consultation");
    if (form) {
      e.preventDefault();
      form.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const btn: React.CSSProperties = {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "var(--font-sans)",
    fontSize: "0.72rem",
    fontWeight: 500,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    textDecoration: "none",
    padding: "0.95rem 0.5rem",
  };

  return (
    <>
      <style>{`
        .tcc-mobile-cta { display: none; }
        @media (max-width: 768px) {
          .tcc-mobile-cta { display: flex; }
          body { padding-bottom: 64px; }
        }
      `}</style>
      <div
        className="tcc-mobile-cta"
        aria-hidden={!show}
        style={{
          position: "fixed",
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 40,
          gap: "0.5rem",
          padding: "0.5rem 0.75rem calc(0.5rem + env(safe-area-inset-bottom))",
          backgroundColor: "rgba(28,25,23,0.96)",
          borderTop: "1px solid rgba(255,255,255,0.08)",
          transform: show ? "translateY(0)" : "translateY(110%)",
          transition: "transform 0.3s ease",
        }}
      >
        <a
          href={business.phoneHref}
          tabIndex={show ? 0 : -1}
          style={{ ...btn, color: "white", border: "1px solid rgba(255,255,255,0.35)" }}
        >
          Call
        </a>
        <Link
          href="/#consultation"
          onClick={goToForm}
          tabIndex={show ? 0 : -1}
          style={{ ...btn, flex: 2, backgroundColor: "var(--brass)", color: "var(--charcoal)", border: "1px solid var(--brass)" }}
        >
          Free Consultation
        </Link>
      </div>
    </>
  );
}
