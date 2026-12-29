import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { services, SITE_URL } from "@/lib/site-content";

export const metadata: Metadata = { title: "IT Consulting & Technology Services", description: "Explore Syberspace IT consulting, software development, AI automation, cloud infrastructure, and technical support services.", alternates: { canonical: `${SITE_URL}/services` } };

export default function ServicesPage() { return <><Navbar/><main><section className="page-hero services-index-hero"><div className="shell"><p className="eyebrow light">Services</p><h1>Technology capability,<br/><em>connected to business value.</em></h1><p>From strategic decisions to engineering and ongoing support, Syberspace helps organisations improve how technology serves their customers and operations.</p></div></section><section className="section service-index"><div className="shell"><div className="expertise-list">{services.map((service) => <Link href={`/services/${service.slug}`} key={service.slug} className="expertise-row"><span className="service-number">{service.number}</span><h2>{service.name}</h2><p>{service.description}</p><span className="row-arrow">↗</span></Link>)}</div><div className="service-index-cta"><h2>Not sure where to start?</h2><p>Describe the business challenge. We will help you identify the most useful first step.</p><Link className="button primary" href="/free-consultation">Book a consultation <span>↗</span></Link></div></div></section></main><Footer/></>; }
