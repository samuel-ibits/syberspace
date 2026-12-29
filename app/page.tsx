import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";
import { products, services, work } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "IT Consulting & Technology Solutions in Nigeria",
  description: "Syberspace helps ambitious businesses make smarter technology decisions, build reliable digital products, and improve operations through practical IT consulting.",
  alternates: { canonical: "https://syberspacesolutions.live" },
};

const challenges = [
  ["Manual operations", "Replace repeated handoffs and spreadsheet-heavy work with clearer, more dependable processes."],
  ["Outdated software", "Modernise the systems that hold back staff, customers, and future product development."],
  ["Disconnected systems", "Make websites, business tools, data, and customer channels work together."],
  ["Uncertain decisions", "Evaluate technology choices against business goals, cost, risk, and long-term ownership."],
  ["Growth constraints", "Strengthen infrastructure and delivery practices before scale turns weaknesses into disruption."],
];

const process = [
  ["01", "Discover", "We learn the business context, people, systems, and constraints before recommending technology."],
  ["02", "Strategize", "We define priorities, a sound solution approach, and a realistic path from today to the desired outcome."],
  ["03", "Build", "We design, engineer, integrate, and test in clear stages with regular review points."],
  ["04", "Support", "We help the solution settle into real operations, then maintain and improve it where needed."],
];

export default function Page() {
  return <><StructuredData /><Navbar /><main>
    <section className="home-hero"><div className="shell hero-grid"><div className="hero-copy"><p className="eyebrow">Technology. Strategy. Growth.</p><h1>Technology expertise.<br/><em>Real business impact.</em></h1><p className="hero-lede">We help ambitious businesses make smarter technology decisions, build reliable digital products, and improve operations through practical IT consulting.</p><div className="button-row"><Link className="button primary" href="/free-consultation">Book a consultation <span>↗</span></Link><Link className="button secondary" href="#expertise">Explore our services <span>↓</span></Link></div><div className="hero-footnote"><span>Based in Lagos</span><span>Working across Africa and globally</span></div></div><div className="hero-visual"><Image src="/images/consulting-team-lagos.png" alt="Business and technology professionals discussing a project in a contemporary Lagos workspace" fill priority sizes="(max-width: 900px) 100vw, 50vw" /><div className="image-caption"><span>Consulting perspective</span><p>Strategy and engineering, considered together.</p></div></div></div></section>

    <section className="intro-strip"><div className="shell"><p>Business-first advice.</p><p>Experienced technical delivery.</p><p>Clear communication throughout.</p></div></section>

    <section className="section expertise" id="expertise"><div className="shell"><div className="section-heading split"><div><p className="eyebrow">Our expertise</p><h2>From technology decisions<br/>to dependable delivery.</h2></div><p>We bring consulting and engineering into one practical partnership—helping teams decide what to do, build it well, and keep it working.</p></div><div className="expertise-list">{services.map((service) => <Link href={`/services/${service.slug}`} key={service.slug} className="expertise-row"><span className="service-number">{service.number}</span><h3>{service.name}</h3><p>{service.description}</p><span className="row-arrow" aria-hidden="true">↗</span></Link>)}</div></div></section>

    <section className="section challenges"><div className="shell challenge-grid"><div className="challenge-intro"><p className="eyebrow light">Business challenges</p><h2>Technology should remove friction—not add to it.</h2><p>Our work begins with the operating problem. The right response may be a better process, a focused integration, a custom product, or a clearer technology roadmap.</p><Link href="/free-consultation" className="text-link light">Discuss your challenge <span>→</span></Link></div><div className="challenge-list">{challenges.map(([title, text], index) => <article key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></div></section>

    <section className="section process"><div className="shell"><div className="section-heading"><p className="eyebrow">How we work</p><h2>A disciplined path from<br/>question to outcome.</h2></div><div className="process-grid">{process.map(([number, title, text]) => <article key={title}><span>{number}</span><div className="process-line"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

    <section className="section products"><div className="shell"><div className="section-heading split"><div><p className="eyebrow">Featured solutions</p><h2>Focused offers for<br/>specific business moments.</h2></div><p>Our campaign products are independent, clearly scoped routes into working with Syberspace. Each can evolve without changing our core consulting services.</p></div><div className="product-grid">{products.map((product, index) => <Link href={product.href} key={product.slug} className="product-card" style={{ "--product-accent": product.accent } as React.CSSProperties}><div className="product-top"><span>0{index + 1}</span><small>{product.label}</small></div><h3>{product.name}</h3><p>{product.description}</p><span className="product-link">Explore the offer <b>↗</b></span></Link>)}</div></div></section>

    <section className="section work" id="work"><div className="shell"><div className="section-heading split"><div><p className="eyebrow">Selected work</p><h2>Practical systems,<br/>designed for use.</h2></div><p>Representative Syberspace initiatives and solution areas. We only publish client names or measured results when we have clear permission and evidence.</p></div><div className="work-list">{work.map((item, index) => <Link href={item.href} key={item.title}><span className="work-index">0{index + 1}</span><div><small>{item.type}</small><h3>{item.title}</h3></div><p>{item.summary}</p><b>↗</b></Link>)}</div></div></section>

    <section className="section why"><div className="shell why-grid"><div><p className="eyebrow">Why Syberspace</p><h2>Senior thinking.<br/>Practical execution.<br/>A partner who stays.</h2></div><div className="why-points"><article><h3>Engineering depth</h3><p>Recommendations are informed by what it takes to design, integrate, ship, and operate technology in the real world.</p></article><article><h3>Business context first</h3><p>We frame technical decisions around operations, customers, risk, cost, and the people who will own the result.</p></article><article><h3>Clear collaboration</h3><p>Direct communication, visible decisions, and documented work make progress easier to understand and manage.</p></article><article><h3>Long-term support</h3><p>We can remain involved after launch to maintain systems, support teams, and guide the next sensible improvement.</p></article></div></div></section>

    <section className="consultation-band"><div className="shell"><div><p className="eyebrow light">Start with a conversation</p><h2>What technology challenge<br/>is holding your business back?</h2></div><div><p>Tell us what is changing, what is not working, or what you are trying to build. We will help you find a practical next step.</p><Link className="button on-dark" href="/free-consultation">Book a consultation <span>↗</span></Link></div></div></section>
  </main><Footer /></>;
}
