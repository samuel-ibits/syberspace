"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import { products, services } from "@/lib/site-content";

function Chevron({ open = false }: { open?: boolean }) { return <svg aria-hidden="true" viewBox="0 0 12 8" className={`nav-chevron ${open ? "is-open" : ""}`}><path d="m1 1.25 5 5 5-5" /></svg>; }

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  useEffect(() => { const close = (event: MouseEvent) => { if (!navRef.current?.contains(event.target as Node)) setExpanded(null); }; document.addEventListener("mousedown", close); return () => document.removeEventListener("mousedown", close); }, []);
  return <header className="site-header"><nav ref={navRef} className="site-nav shell" aria-label="Primary navigation">
    <Link href="/" className="brand-link" aria-label="Syberspace Solutions home"><Logo /></Link>
    <div className="desktop-nav">
      <Link href="/" className={pathname === "/" ? "active" : ""}>Home</Link>
      <div className="nav-group" onMouseEnter={() => setExpanded("services")} onMouseLeave={() => setExpanded(null)}><button type="button" aria-expanded={expanded === "services"} aria-controls="services-menu" onClick={() => setExpanded(expanded === "services" ? null : "services")}>Services <Chevron open={expanded === "services"} /></button><div id="services-menu" className={`nav-panel services-panel ${expanded === "services" ? "open" : ""}`}><p className="nav-panel-label">Technology services</p>{services.map((service) => <Link key={service.slug} href={`/services/${service.slug}`}><span>{service.number}</span><div><strong>{service.navName}</strong><small>{service.description}</small></div></Link>)}<Link href="/services" className="nav-view-all">View all services <span aria-hidden="true">→</span></Link></div></div>
      <div className="nav-group" onMouseEnter={() => setExpanded("products")} onMouseLeave={() => setExpanded(null)}><button type="button" aria-expanded={expanded === "products"} aria-controls="products-menu" onClick={() => setExpanded(expanded === "products" ? null : "products")}>Products <Chevron open={expanded === "products"} /></button><div id="products-menu" className={`nav-panel products-panel ${expanded === "products" ? "open" : ""}`}><p className="nav-panel-label">Campaign offers</p>{products.map((product) => <Link key={product.slug} href={product.href}><i style={{ background: product.accent }} /><div><strong>{product.name}</strong><small>{product.label}</small></div></Link>)}</div></div>
      <Link href="/#work">Case Studies</Link><Link href="/about">About Us</Link><Link href="/#contact">Contact</Link>
    </div>
    <Link href="/free-consultation" className="nav-cta">Book a consultation</Link>
    <button className="menu-button" type="button" aria-expanded={mobileOpen} aria-controls="mobile-menu" aria-label={mobileOpen ? "Close menu" : "Open menu"} onClick={() => setMobileOpen(!mobileOpen)}><span /><span /><span /></button>
    <div id="mobile-menu" className={`mobile-menu ${mobileOpen ? "open" : ""}`} onClick={(event) => { if ((event.target as HTMLElement).closest("a")) { setMobileOpen(false); setExpanded(null); } }}><Link href="/">Home</Link><button type="button" aria-expanded={expanded === "mobile-services"} onClick={() => setExpanded(expanded === "mobile-services" ? null : "mobile-services")}>Services <Chevron open={expanded === "mobile-services"} /></button>{expanded === "mobile-services" && <div className="mobile-submenu">{services.map((service) => <Link key={service.slug} href={`/services/${service.slug}`}>{service.navName}</Link>)}</div>}<button type="button" aria-expanded={expanded === "mobile-products"} onClick={() => setExpanded(expanded === "mobile-products" ? null : "mobile-products")}>Products <Chevron open={expanded === "mobile-products"} /></button>{expanded === "mobile-products" && <div className="mobile-submenu">{products.map((product) => <Link key={product.slug} href={product.href}>{product.name}</Link>)}</div>}<Link href="/#work">Case Studies</Link><Link href="/about">About Us</Link><Link href="/#contact">Contact</Link><Link href="/free-consultation" className="mobile-cta">Book a consultation</Link></div>
  </nav></header>;
}
