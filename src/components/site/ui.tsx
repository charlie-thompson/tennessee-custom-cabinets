import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/business";
import type { Project } from "@/lib/projects";

// ─── Typography ───────────────────────────────────────────────────────────────

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      style={{
        fontFamily: "var(--font-sans)",
        fontSize: "0.65rem",
        fontWeight: 400,
        color: light ? "var(--brass-light)" : "var(--brass)",
        letterSpacing: "0.35em",
        textTransform: "uppercase",
        marginBottom: "1rem",
      }}
    >
      {children}
    </p>
  );
}

export function H2({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <h2
      style={{
        fontFamily: "var(--font-serif)",
        fontWeight: 300,
        fontSize: "clamp(1.9rem, 3.4vw, 2.75rem)",
        color: light ? "white" : "var(--charcoal)",
        lineHeight: 1.15,
        marginBottom: "1.25rem",
      }}
    >
      {children}
    </h2>
  );
}

export function P({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      style={{
        fontFamily: "var(--font-sans)",
        fontWeight: 300,
        fontSize: "1rem",
        color: light ? "rgba(255,255,255,0.68)" : "var(--text-muted)",
        lineHeight: 1.8,
        marginBottom: "1.25rem",
      }}
    >
      {children}
    </p>
  );
}

// ─── Layout ───────────────────────────────────────────────────────────────────

const TONES = {
  cream: "var(--cream)",
  "cream-dark": "var(--cream-dark)",
  dark: "var(--charcoal)",
} as const;

export function Section({
  tone = "cream",
  narrow = false,
  id,
  children,
}: {
  tone?: keyof typeof TONES;
  narrow?: boolean;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} style={{ backgroundColor: TONES[tone], padding: "5.5rem 0" }}>
      <div style={{ maxWidth: narrow ? "820px" : "1200px", margin: "0 auto", padding: "0 1.5rem" }}>
        {children}
      </div>
    </section>
  );
}

// ─── Breadcrumbs (+ BreadcrumbList JSON-LD) ───────────────────────────────────

export type Crumb = { name: string; href: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ name: "Home", href: "/" }, ...items];
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.name,
            item: `${SITE_URL}${c.href}`,
          })),
        }}
      />
      <nav aria-label="Breadcrumb" style={{ marginBottom: "1.5rem" }}>
        <ol
          style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
            display: "flex",
            flexWrap: "wrap",
            gap: "0.5rem",
            fontFamily: "var(--font-sans)",
            fontSize: "0.68rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.55)",
          }}
        >
          {all.map((c, i) => (
            <li key={c.href} style={{ display: "flex", gap: "0.5rem" }}>
              {i < all.length - 1 ? (
                <>
                  <Link href={c.href} className="tcc-link tcc-link-light" style={{ borderBottom: "none" }}>
                    {c.name}
                  </Link>
                  <span aria-hidden>/</span>
                </>
              ) : (
                <span aria-current="page">{c.name}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

// ─── Page hero ────────────────────────────────────────────────────────────────

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  image: string;
  imageAlt: string;
  crumbs: Crumb[];
  children?: React.ReactNode;
}) {
  return (
    <section
      style={{
        position: "relative",
        minHeight: "68vh",
        display: "flex",
        alignItems: "flex-end",
        backgroundColor: "var(--charcoal)",
        overflow: "hidden",
      }}
    >
      <Image src={image} alt={imageAlt} fill priority quality={85} sizes="100vw" className="object-cover object-center" />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(28,25,23,0.94) 0%, rgba(28,25,23,0.7) 45%, rgba(28,25,23,0.5) 100%)",
        }}
      />
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "9rem 1.5rem 4rem",
        }}
      >
        <Breadcrumbs items={crumbs} />
        <Eyebrow light>{eyebrow}</Eyebrow>
        <h1
          style={{
            fontFamily: "var(--font-serif)",
            fontWeight: 300,
            fontSize: "clamp(2.4rem, 5.5vw, 4.25rem)",
            lineHeight: 1.08,
            color: "white",
            maxWidth: "860px",
            marginBottom: intro ? "1.25rem" : 0,
          }}
        >
          {title}
        </h1>
        {intro && (
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 300,
              fontSize: "clamp(1rem, 1.5vw, 1.125rem)",
              color: "rgba(255,255,255,0.85)",
              lineHeight: 1.75,
              maxWidth: "640px",
            }}
          >
            {intro}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}

// ─── Buttons ──────────────────────────────────────────────────────────────────

export function ButtonLink({
  href,
  variant = "filled",
  children,
}: {
  href: string;
  variant?: "filled" | "outline";
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className={`tcc-btn tcc-btn-${variant}`}>
      {children}
    </Link>
  );
}

// ─── Project grid ─────────────────────────────────────────────────────────────

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" style={{ gap: "1.25rem" }}>
      {projects.map((p) => (
        <Link key={p.slug} href={`/projects/${p.slug}`} className="tcc-card" style={{ textDecoration: "none", display: "block" }}>
          <div style={{ position: "relative", aspectRatio: "4 / 3", overflow: "hidden", backgroundColor: "var(--cream-dark)" }}>
            <Image
              src={p.images[0].src}
              alt={p.images[0].alt}
              fill
              quality={80}
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </div>
          <div style={{ padding: "1rem 0.25rem 0.5rem" }}>
            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "0.58rem",
                fontWeight: 500,
                color: "var(--brass)",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
              }}
            >
              {p.category}
            </span>
            <h3
              style={{
                fontFamily: "var(--font-serif)",
                fontWeight: 400,
                fontSize: "1.3rem",
                color: "var(--charcoal)",
                lineHeight: 1.25,
                marginTop: "0.25rem",
              }}
            >
              {p.title}
            </h3>
          </div>
        </Link>
      ))}
    </div>
  );
}

// ─── Link list (internal linking blocks) ──────────────────────────────────────

export function LinkList({ title, links, light = false }: { title: string; links: Crumb[]; light?: boolean }) {
  return (
    <div>
      <p
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "0.6rem",
          fontWeight: 500,
          color: "var(--brass)",
          letterSpacing: "0.25em",
          textTransform: "uppercase",
          marginBottom: "1rem",
        }}
      >
        {title}
      </p>
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.65rem" }}>
        {links.map((l) => (
          <li key={l.href} style={{ fontFamily: "var(--font-sans)", fontWeight: 300, fontSize: "0.95rem" }}>
            <Link href={l.href} className={`tcc-link${light ? " tcc-link-light" : ""}`}>
              {l.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
