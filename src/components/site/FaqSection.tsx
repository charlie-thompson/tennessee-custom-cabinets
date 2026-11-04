import Link from "next/link";
import FaqList from "./FaqList";
import { Eyebrow } from "./ui";
import { faqs } from "@/lib/faqs";

/** Homepage FAQ block. */
export default function FaqSection() {
  return (
    <section id="faq" style={{ backgroundColor: "var(--cream)", padding: "6rem 0" }}>
      <div style={{ maxWidth: "860px", margin: "0 auto", padding: "0 1.5rem" }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <Eyebrow>Questions</Eyebrow>
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontWeight: 300,
              fontSize: "clamp(2.2rem, 4vw, 3.5rem)",
              color: "var(--charcoal)",
              lineHeight: 1.1,
            }}
          >
            Custom cabinet{" "}
            <em style={{ fontStyle: "italic", color: "var(--brass)" }}>questions, answered.</em>
          </h2>
        </div>
        <FaqList faqs={faqs} />
        <p style={{ textAlign: "center", marginTop: "2.5rem", fontFamily: "var(--font-sans)", fontWeight: 300 }}>
          <Link href="/faq" className="tcc-link">
            See all FAQs
          </Link>
        </p>
      </div>
    </section>
  );
}
