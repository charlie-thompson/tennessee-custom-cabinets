"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { services } from "@/lib/services";
import { cities } from "@/lib/cities";

type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

const NAV_LINKS: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    children: services.map((s) => ({ label: s.name, href: `/services/${s.slug}` })),
  },
  { label: "Collections", href: "/collections" },
  {
    label: "Areas",
    href: "/custom-cabinets",
    children: cities.map((c) => ({ label: c.name, href: `/custom-cabinets/${c.slug}` })),
  },
  { label: "Projects", href: "/projects" },
  { label: "For Builders", href: "/builders" },
  { label: "Resources", href: "/resources" },
];

function useAnchorNav() {
  const pathname = usePathname();

  return (href: string, onDone?: () => void) => {
    if (!href.startsWith("#")) {
      window.location.href = href;
      onDone?.();
      return;
    }
    const target = document.getElementById(href.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    } else if (pathname !== "/") {
      window.location.href = `/${href}`;
    }
    onDone?.();
  };
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useAnchorNav();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <style>{`
        .mobile-only { display: none !important; }
        @media (max-width: 768px) { .mobile-only { display: flex !important; } }
        .tcc-desk-nav { gap: 2.5rem; white-space: nowrap; }
        @media (max-width: 1180px) { .tcc-desk-nav { gap: 1.25rem; } .tcc-desk-nav a, .tcc-desk-nav button { font-size: 0.66rem !important; letter-spacing: 0.1em !important; } }
        @media (max-width: 960px) { .tcc-desk-nav { gap: 0.9rem; } .tcc-nav-logo img { width: 130px !important; height: auto !important; } .tcc-nav-inner { padding: 0 1.25rem !important; } .tcc-desk-nav .tcc-nav-cta { padding: 0.5rem 0.75rem !important; } }
        @media (max-width: 880px) { .tcc-desk-nav .tcc-nav-cta { display: none !important; } }
      `}</style>
      <nav
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          backgroundColor: scrolled ? "rgba(28,25,23,0.95)" : "transparent",
          backdropFilter: scrolled ? "blur(14px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(14px)" : "none",
          transition: "background-color 0.4s ease, backdrop-filter 0.4s ease",
        }}
      >
        <div className="tcc-nav-inner"
          style={{
            maxWidth: "1400px",
            margin: "0 auto",
            padding: "0 2.5rem",
            gap: "1rem",
            height: "80px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <Link href="/" className="tcc-nav-logo" style={{ display: "flex", flexShrink: 0 }}>
            <Image
              src="/TN-custom-cabinets-logo.PNG"
              alt="Tennessee Custom Cabinets"
              width={200}
              height={56}
              style={{ objectFit: "contain" }}
              priority
            />
          </Link>

          {/* Desktop nav */}
          <div
            className="hidden md:flex tcc-desk-nav"
            style={{ alignItems: "center" }}
          >
            {NAV_LINKS.map((link) =>
              link.children ? (
                <NavDropdown key={link.label} item={link} />
              ) : (
                <NavLinkItem
                  key={link.label}
                  href={link.href}
                  onClick={() => navigate(link.href)}
                >
                  {link.label}
                </NavLinkItem>
              )
            )}
            <ConsultationCTA onClick={() => navigate("#consultation")} />
          </div>

          {/* Mobile toggle */}
          <button
            className="mobile-only"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle navigation"
            style={{
              background: "none",
              border: "none",
              color: "white",
              cursor: "pointer",
              padding: "4px",
              display: "flex",
              alignItems: "center",
            }}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed inset-x-0 top-[80px] z-40 md:hidden"
            style={{
              maxHeight: "calc(100dvh - 80px)",
              overflowY: "auto",
              backgroundColor: "rgba(28,25,23,0.98)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              borderTop: "1px solid rgba(181,146,76,0.15)",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                padding: "2rem 2.5rem 2.5rem",
                gap: "0",
              }}
            >
              {NAV_LINKS.map((link, i) => (
                <div
                  key={link.label}
                  style={{
                    padding: "1rem 0",
                    borderBottom:
                      i < NAV_LINKS.length - 1
                        ? "1px solid rgba(255,255,255,0.06)"
                        : "none",
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: "0.8rem",
                      fontWeight: 400,
                      color: "rgba(255,255,255,0.8)",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      textDecoration: "none",
                      display: "block",
                    }}
                  >
                    {link.label}
                  </Link>
                  {link.children && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem 1.25rem", marginTop: "0.75rem" }}>
                      {link.children.map((c) => (
                        <Link
                          key={c.href}
                          href={c.href}
                          onClick={() => setMobileOpen(false)}
                          style={{
                            fontFamily: "var(--font-sans)",
                            fontSize: "0.85rem",
                            fontWeight: 300,
                            color: "rgba(255,255,255,0.55)",
                            textDecoration: "none",
                          }}
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <button
                onClick={() => navigate("#consultation", () => setMobileOpen(false))}
                style={{
                  background: "none",
                  cursor: "pointer",
                  fontFamily: "var(--font-sans)",
                  fontSize: "0.75rem",
                  fontWeight: 500,
                  color: "var(--brass)",
                  border: "1px solid var(--brass)",
                  padding: "0.875rem 1.5rem",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  textAlign: "center",
                  marginTop: "1.5rem",
                }}
              >
                Free Consultation
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLinkItem({
  href,
  onClick,
  children,
}: {
  href: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  if (!href.startsWith("#")) {
    return (
      <Link
        href={href}
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "0.875rem",
          fontWeight: 400,
          color: "rgba(255,255,255,0.82)",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          textDecoration: "none",
          transition: "color 0.2s ease",
          position: "relative",
          textShadow: "0 1px 8px rgba(0,0,0,0.6)",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "var(--brass-light)")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.82)")}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      onClick={onClick}
      style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        fontFamily: "var(--font-sans)",
        fontSize: "0.875rem",
        fontWeight: 400,
        color: "rgba(255,255,255,0.82)",
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        textDecoration: "none",
        transition: "color 0.2s ease",
        position: "relative",
        textShadow: "0 1px 8px rgba(0,0,0,0.6)",
        padding: 0,
      }}
      onMouseEnter={(e) => (e.currentTarget.style.color = "var(--brass-light)")}
      onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.82)")}
    >
      {children}
    </button>
  );
}

function ConsultationCTA({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="tcc-nav-cta"
      style={{
        background: "transparent",
        cursor: "pointer",
        fontFamily: "var(--font-sans)",
        fontSize: "0.68rem",
        fontWeight: 500,
        color: "var(--brass)",
        border: "1px solid var(--brass)",
        padding: "0.55rem 1.3rem",
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        textDecoration: "none",
        transition: "background-color 0.2s ease, color 0.2s ease",
        display: "inline-block",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = "var(--brass)";
        e.currentTarget.style.color = "var(--charcoal)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = "transparent";
        e.currentTarget.style.color = "var(--brass)";
      }}
    >
      Free Consultation
    </button>
  );
}

function NavDropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      style={{ position: "relative" }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <Link
        href={item.href}
        aria-haspopup="true"
        aria-expanded={open}
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "0.875rem",
          fontWeight: 400,
          color: open ? "var(--brass-light)" : "rgba(255,255,255,0.82)",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          textDecoration: "none",
          transition: "color 0.2s ease",
          textShadow: "0 1px 8px rgba(0,0,0,0.6)",
          display: "inline-flex",
          alignItems: "center",
          gap: "0.3rem",
          padding: "1.75rem 0",
        }}
      >
        {item.label}
        <ChevronDown size={13} />
      </Link>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            style={{
              position: "absolute",
              top: "100%",
              left: "-1.25rem",
              minWidth: "240px",
              backgroundColor: "rgba(28,25,23,0.97)",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              borderTop: "1px solid var(--brass)",
              padding: "0.75rem 0",
              boxShadow: "0 12px 40px rgba(0,0,0,0.35)",
            }}
          >
            {item.children!.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                onClick={() => setOpen(false)}
                style={{
                  display: "block",
                  padding: "0.6rem 1.25rem",
                  fontFamily: "var(--font-sans)",
                  fontSize: "0.85rem",
                  fontWeight: 300,
                  color: "rgba(255,255,255,0.75)",
                  textDecoration: "none",
                  transition: "color 0.2s ease",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--brass-light)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.75)")}
              >
                {c.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
