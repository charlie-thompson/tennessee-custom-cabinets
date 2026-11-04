import JsonLd from "@/components/JsonLd";

export type Faq = { q: string; a: string };

export function faqPageJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** Accessible FAQ list. Answers stay in the HTML (details/summary) so crawlers see them. */
export default function FaqList({
  faqs,
  light = false,
  withJsonLd = true,
}: {
  faqs: Faq[];
  light?: boolean;
  withJsonLd?: boolean;
}) {
  const line = light ? "rgba(255,255,255,0.1)" : "rgba(28,25,23,0.12)";
  return (
    <>
      {withJsonLd && <JsonLd data={faqPageJsonLd(faqs)} />}
      <div style={{ borderTop: `1px solid ${line}` }}>
        {faqs.map((f) => (
          <details key={f.q} className="tcc-faq" style={{ borderBottom: `1px solid ${line}` }}>
            <summary
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                gap: "1.5rem",
                padding: "1.35rem 0",
              }}
            >
              <h3
                style={{
                  fontFamily: "var(--font-serif)",
                  fontWeight: 400,
                  fontSize: "1.3rem",
                  lineHeight: 1.3,
                  color: light ? "white" : "var(--charcoal)",
                  margin: 0,
                }}
              >
                {f.q}
              </h3>
              <span
                aria-hidden
                className="tcc-faq-icon"
                style={{ color: "var(--brass)", fontSize: "1.4rem", lineHeight: 1, transition: "transform 0.2s ease" }}
              >
                +
              </span>
            </summary>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 300,
                fontSize: "0.98rem",
                lineHeight: 1.8,
                color: light ? "rgba(255,255,255,0.68)" : "var(--text-muted)",
                padding: "0 2.5rem 1.5rem 0",
                margin: 0,
              }}
            >
              {f.a}
            </p>
          </details>
        ))}
      </div>
    </>
  );
}
