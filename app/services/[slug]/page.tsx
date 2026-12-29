import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getService, services, SITE_URL } from "@/lib/site-content";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return services.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const service = getService((await params).slug); if (!service) return { title:"Service not found" }; return { title: service.name, description: service.description, alternates:{ canonical:`${SITE_URL}/services/${service.slug}` }, openGraph:{ title:`${service.name} | Syberspace Solutions`, description:service.description, url:`${SITE_URL}/services/${service.slug}`, type:"website" } }; }

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug); if (!service) notFound();
  const url = `${SITE_URL}/services/${service.slug}`;
  const schema = { "@context":"https://schema.org", "@type":"Service", name:service.name, description:service.description, url, provider:{ "@type":"ProfessionalService", name:"Syberspace Solutions", url:SITE_URL }, areaServed:["Nigeria","Africa","International"] };
  return <><Navbar/><main className={`service-page tone-${service.tone}`}><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/><section className="service-hero"><div className="shell"><nav aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/services">Services</Link><span>/</span><span>{service.navName}</span></nav><div className="service-hero-grid"><div><p className="eyebrow light">{service.eyebrow}</p><h1>{service.hero}</h1></div><div><p>{service.description}</p><Link className="button on-dark" href="/free-consultation">Discuss this service <span>↗</span></Link></div></div><div className="service-banner-image"><Image src="/images/consulting-team-lagos.png" alt="African business and technology professionals collaborating during a strategy session" fill sizes="(max-width: 820px) 100vw, 1240px" priority/><div><span>{service.name}</span><p>Strategy and delivery, working together.</p></div></div><div className="capability-line">{service.capabilities.map(item=><span key={item}>{item}</span>)}</div></div></section>
  <section className="section service-problems"><div className="shell service-two-col"><div><p className="eyebrow">Where we help</p><h2>When this service<br/>makes sense.</h2></div><div className="numbered-list">{service.problems.map((problem,index)=><div key={problem}><span>0{index+1}</span><p>{problem}</p></div>)}</div></div></section>
  <section className="section service-deliverables"><div className="shell service-two-col"><div><p className="eyebrow light">What we can deliver</p><h2>A focused engagement,<br/>shaped around the need.</h2><p>Scope is agreed after discovery so the work is proportionate to the problem, operating environment, and team.</p></div><ol>{service.deliverables.map((item,index)=><li key={item}><span>0{index+1}</span>{item}</li>)}</ol></div></section>
  <section className="section service-process"><div className="shell"><div className="section-heading"><p className="eyebrow">Engagement process</p><h2>Clear stages. Visible decisions.</h2></div><div className="process-grid">{service.process.map((step,index)=><article key={step.title}><span>0{index+1}</span><div className="process-line"/><h3>{step.title}</h3><p>{step.text}</p></article>)}</div></div></section>
  <section className="section service-faq"><div className="shell service-two-col"><div><p className="eyebrow">Common questions</p><h2>Useful context<br/>before we talk.</h2></div><div>{service.faqs.map(faq=><details key={faq.question}><summary>{faq.question}<span>+</span></summary><p>{faq.answer}</p></details>)}</div></div></section>
  <section className="consultation-band"><div className="shell"><div><p className="eyebrow light">Start a conversation</p><h2>Let’s understand the problem first.</h2></div><div><p>Share the outcome you need, the systems involved, and what is getting in the way.</p><Link className="button on-dark" href="/free-consultation">Book a consultation <span>↗</span></Link></div></div></section></main><Footer/></>;
}
