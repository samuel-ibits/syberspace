import type { Metadata } from "next";
import FreeConsultationForm from "@/components/FreeConsultationForm";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/lib/site-content";

const url = `${SITE_URL}/free-consultation`;

export const metadata: Metadata = {
  title: "Book a Technology Consultation",
  description:
    "Book a 30-minute Syberspace technology consultation to discuss your technology strategy, software, AI automation, infrastructure, or support needs.",
  alternates: {
    canonical: url,
  },
  openGraph: {
    title: "Book a Technology Consultation | Syberspace",
    description:
      "Use this page to book a Syberspace consultation and share the technology challenge you want to solve.",
    url,
    type: "website",
  },
};

const benefits = [
  "Review your business challenge and the systems involved.",
  "Identify the most practical technology options.",
  "Discuss what can be delivered now and what needs a roadmap.",
  "Leave with clear next steps, even if you are not ready to build yet.",
];

export default function FreeConsultationPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    name: "Book a Technology Consultation",
    url,
    description: metadata.description,
    inLanguage: "en-NG",
    provider: { "@id": `${SITE_URL}/#organization` },
    about: ["IT consulting", "software development", "AI automation", "cloud infrastructure"],
  };

  return (
    <><Navbar/><main className="consultation-page" id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="shell consultation-layout">
        <div>
          <p className="eyebrow">A practical first conversation</p>
          <h1>Book a technology consultation.</h1>
          <p className="consultation-lede">Tell us what is changing, what is not working, or what you need to build. We will respond with the most useful next step—without sales pressure or technical jargon.</p>
          <div className="consultation-benefits">
            {benefits.map(benefit => (
              <div key={benefit}><span>✓</span>{benefit}</div>
            ))}
          </div>
          <div className="calendar-fallback"><strong>Prefer to choose a time yourself?</strong><a href="https://calendar.app.google/syberspace" target="_blank" rel="noreferrer">Open our calendar ↗</a></div>
        </div>
        <FreeConsultationForm />
      </section>
    </main><Footer/></>
  );
}
