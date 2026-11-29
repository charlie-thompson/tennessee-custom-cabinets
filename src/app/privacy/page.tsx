import type { Metadata } from "next";
import { PageHero, Section, H2, P } from "@/components/site/ui";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Tennessee Custom Cabinets collects, uses and protects the information you share on our website.",
  alternates: { canonical: "/privacy" },
};

const EFFECTIVE = "November 29, 2026";

function List({ items }: { items: React.ReactNode[] }) {
  return (
    <ul
      style={{
        fontFamily: "var(--font-sans)",
        fontWeight: 300,
        fontSize: "1rem",
        color: "var(--text-muted)",
        lineHeight: 1.8,
        margin: "0 0 1.25rem 1.25rem",
        listStyle: "disc",
      }}
    >
      {items.map((item, i) => (
        <li key={i} style={{ marginBottom: "0.4rem" }}>
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function PrivacyPage() {
  const a = business.address;
  return (
    <main>
      <PageHero
        eyebrow="Privacy"
        title="Privacy Policy"
        intro={`Effective ${EFFECTIVE}`}
        image="/images/projects/kitchen-01.JPG"
        imageAlt="Custom kitchen cabinetry"
        crumbs={[{ name: "Privacy Policy", href: "/privacy" }]}
      />
      <Section narrow>
        <P>
          Tennessee Custom Cabinets (&ldquo;we,&rdquo; &ldquo;us&rdquo;) respects your privacy. This policy explains what
          information we collect when you visit tennesseecustomcabinets.com or contact us, how we use it, and the
          choices you have.
        </P>

        <H2>Information you give us</H2>
        <P>When you request a consultation or send a trade inquiry, we collect what you enter, such as:</P>
        <List
          items={[
            "Your name, email address and phone number",
            "Your project zip code or location",
            "Project details such as room, style, timeline, budget and any message you include",
            "For trade inquiries, your company name and role",
          ]}
        />

        <H2>Information collected automatically</H2>
        <P>
          Like most websites, we use cookies and similar tools to understand how visitors find and use our site. These
          may record your IP address, browser and device type, pages viewed, the website or ad that referred you, and
          ad click identifiers. We use:
        </P>
        <List
          items={[
            "Google Analytics, to measure site traffic and which pages are useful",
            "Google Ads and Google Tag Manager, to measure whether our ads lead to inquiries",
            "HubSpot, our customer relationship tool, which links your visits to your inquiry when you submit a form",
          ]}
        />

        <H2>How we use your information</H2>
        <List
          items={[
            "To respond to your inquiry and schedule your consultation",
            "To prepare quotes, design your project and provide our services",
            "To send you a confirmation or follow-up about your inquiry",
            "To understand which marketing brings us customers, so we can improve our website and advertising",
          ]}
        />

        <H2>How we share information</H2>
        <P>
          We do not sell your personal information. We share it only with service providers that help us run our
          business, and only as needed for that purpose:
        </P>
        <List
          items={[
            "HubSpot, to store and manage inquiries",
            "Google (Analytics, Ads and Tag Manager), for site measurement and advertising. When you submit a form, we may share hashed (encoded) contact details with Google to measure ad performance.",
            "Our email provider, to send inquiry notifications",
            "Our website hosting provider",
          ]}
        />
        <P>We may also disclose information if required by law.</P>

        <H2>Your choices</H2>
        <List
          items={[
            "You can block or delete cookies in your browser settings.",
            <>
              You can control Google ad personalization at{" "}
              <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="tcc-link">
                adssettings.google.com
              </a>{" "}
              and opt out of Google Analytics with Google&rsquo;s browser add-on.
            </>,
            "You can unsubscribe from any email using the link in that email.",
            "You can ask us to access, correct or delete the information we hold about you by contacting us below.",
          ]}
        />

        <H2>How long we keep information</H2>
        <P>
          We keep inquiry and customer information as long as needed to serve you and to meet our business, tax and
          legal obligations, then delete it.
        </P>

        <H2>Children</H2>
        <P>Our website is intended for adults and is not directed to children under 13.</P>

        <H2>Changes to this policy</H2>
        <P>If we update this policy, we will post the new version here with a new effective date.</P>

        <H2>Contact us</H2>
        <P>
          Tennessee Custom Cabinets
          <br />
          {a.street}, {a.city}, {a.region} {a.postalCode}
          <br />
          <a href={`mailto:${business.email}`} className="tcc-link">
            {business.email}
          </a>
          <br />
          <a href={business.phoneHref} className="tcc-link">
            {business.phoneDisplay}
          </a>
        </P>
      </Section>
    </main>
  );
}
