import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CustomIcon from "@/components/CustomIcon";
import Logo from "@/components/Logo";

const pageUrl = "https://www.syberspacesolutions.live/tailors";
const whatsappUrl =
  "https://wa.me/2348151519625?text=Hi%2C%20I%20want%20to%20know%20how%20to%20charge%20more%20for%20my%20designs.";

export const metadata: Metadata = {
  title: "Website, Booking and Deposits for Nigerian Tailors",
  description:
    "Help clients understand the value behind your tailoring prices with a premium website, booking page, deposit system and clearer pricing setup.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Stop Getting Haggled Down on Your Tailoring Work",
    description:
      "A premium website, booking page, deposit system and clearer pricing setup for Nigerian tailors and fashion designers.",
    url: pageUrl,
    type: "website",
    images: [
      {
        url: "/campaigns/tailor-page-review.png",
        width: 1120,
        height: 1400,
        alt: "Free page review for tailors and fashion designers",
      },
    ],
  },
};

const system = [
  {
    icon: "web" as const,
    title: "Premium website",
    text: "Present your best work, process and brand story in one polished place that feels as considered as your designs.",
  },
  {
    icon: "calendar" as const,
    title: "Booking page",
    text: "Let serious customers choose the right service and understand what you need before they request a slot.",
  },
  {
    icon: "security" as const,
    title: "Deposit system",
    text: "Make the deposit and booking process clear so customers know what secures their production slot.",
  },
  {
    icon: "chart" as const,
    title: "Pricing setup",
    text: "Structure how you present labour, design complexity, materials and delivery so the price has context.",
  },
];

const reviewPoints = [
  "Whether your photos communicate the quality of your work",
  "Whether your page explains what customers are paying for",
  "Where your booking process creates uncertainty or time wasting",
  "How a website, pricing structure and deposit flow could support your brand",
];

export default function TailorsCampaignPage() {
  return (
    <main data-theme="light" className="min-h-screen bg-[#fffaf0] text-[#071126]">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Syberspace home">
          <Logo width={170} height={38} monochromeText />
        </Link>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#071126] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#17213a]"
        >
          <CustomIcon name="whatsapp" className="h-4 w-4" /> Message us
        </a>
      </header>

      <section className="overflow-hidden border-y border-[#e9dfc8] bg-[#f8b93f]">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:px-8 lg:py-20">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-[#071126]">
              For Nigerian tailors and fashion designers
            </p>
            <h1 className="mt-5 max-w-4xl text-5xl font-black leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
              Clients love your work. Help them understand your price.
            </h1>
            <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-[#17213a] sm:text-xl">
              Get a premium website, booking page, deposit system and clearer pricing setup for your tailoring brand. Built to present your value before the haggling starts.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#071126] px-6 py-4 text-base font-black text-white shadow-xl shadow-[#071126]/20 transition hover:-translate-y-0.5 hover:bg-[#17213a]"
              >
                <CustomIcon name="whatsapp" className="h-5 w-5" /> Get a free page review
              </a>
              <a
                href="#system"
                className="inline-flex items-center justify-center rounded-xl border-2 border-[#071126]/20 bg-white/70 px-6 py-4 text-base font-black text-[#071126] transition hover:bg-white"
              >
                See what we build
              </a>
            </div>
            <p className="mt-5 text-sm font-bold text-[#34405b]">Private WhatsApp conversation. No payment is required for the review.</p>
          </div>

          <div className="mx-auto w-full max-w-md overflow-hidden rounded-[2rem] border-4 border-[#071126] bg-[#071126] shadow-[18px_18px_0_rgba(7,17,38,0.18)]">
            <Image
              src="/campaigns/tailor-page-review.png"
              alt="Syberspace free page review for tailors and fashion designers"
              width={1120}
              height={1400}
              priority
              className="h-auto w-full"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="lg:sticky lg:top-8">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-[#a75d00]">Why price feels difficult</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Quality is easier to value when customers can see the full picture.</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              An Instagram feed can show beautiful finished outfits without explaining the consultation, measurements, construction, fittings, detail and time behind them. Your sales experience should make that value easier to understand.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Your best work is buried", "New customers scroll past your strongest pieces or never see the range of work you can handle."],
              ["Every enquiry starts from zero", "You repeat the same questions about style, date, measurements and budget in every chat."],
              ["The deposit feels improvised", "Customers do not have a clear path from interest to a properly secured production slot."],
              ["The price arrives without context", "A single total can feel high when the customer has not seen the work and decisions behind it."],
            ].map(([title, text], index) => (
              <article key={title} className="rounded-3xl border border-[#eadfca] bg-white p-6 shadow-sm">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f8b93f] text-sm font-black">0{index + 1}</span>
                <h3 className="mt-5 text-xl font-black">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="system" className="scroll-mt-8 border-y border-slate-800 bg-[#071126] text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-[#f8b93f]">The Syberspace system</p>
          <h2 className="mt-3 max-w-4xl text-4xl font-black tracking-tight sm:text-5xl">A clearer journey from “How much?” to a serious booking.</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {system.map((item) => (
              <article key={item.title} className="rounded-3xl border border-white/15 bg-white/5 p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f8b93f] text-[#071126]">
                  <CustomIcon name={item.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl font-black">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:px-8">
        <div className="rounded-[2rem] border border-[#eadfca] bg-white p-7 shadow-[0_24px_70px_rgba(7,17,38,0.08)] sm:p-10">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-[#a75d00]">Free first step</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight">We will review your current page before recommending anything.</h2>
          <ul className="mt-8 space-y-4">
            {reviewPoints.map((point) => (
              <li key={point} className="flex gap-3 text-sm leading-relaxed text-slate-700">
                <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-[#f8b93f] text-[#071126]">
                  <CustomIcon name="check" className="h-3.5 w-3.5" />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-black uppercase tracking-[0.2em] text-[#a75d00]">Delivery promise</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Live in 14 days or you do not pay.</h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            Once the agreed content and approvals are supplied, we build the defined website, booking and deposit experience within 14 days. The exact scope, start date and acceptance terms are confirmed in writing before work begins.
          </p>
          <div className="mt-7 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-amber-950">
            This is a delivery guarantee for the agreed project scope. It is not a promise of higher income, sales or specific business results.
          </div>
        </div>
      </section>

      <section className="bg-[#f8b93f]">
        <div className="mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-[#34405b]">Start with the free review</p>
          <h2 className="mx-auto mt-3 max-w-3xl text-4xl font-black tracking-tight sm:text-5xl">What do you make, and how many pieces do you complete each month?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-[#34405b]">Message us on WhatsApp. We will ask about your work, average price and current page, then show you what we would improve.</p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-[#071126] px-7 py-4 text-base font-black text-white shadow-xl shadow-[#071126]/20 transition hover:-translate-y-0.5 hover:bg-[#17213a]"
          >
            <CustomIcon name="whatsapp" className="h-5 w-5" /> Message Syberspace on WhatsApp
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-black">Questions tailors usually ask</h2>
        <div className="mt-7 space-y-4">
          {[
            ["Is the page review really free?", "Yes. We review your current page and explain the clearest opportunities we see. You decide whether you want to discuss a build."],
            ["Do I need to stop using Instagram?", "No. Instagram can continue attracting attention. Your website gives interested customers a clearer place to understand your work and begin a booking."],
            ["Will customers still contact me on WhatsApp?", "Yes. The website and ad route serious enquiries into your existing WhatsApp Business conversation."],
            ["Does the 14-day promise guarantee more sales?", "No. It guarantees delivery of the agreed project scope under the written terms, not revenue, pricing power or sales results."],
          ].map(([question, answer]) => (
            <details key={question} className="rounded-2xl border border-[#eadfca] bg-white p-5">
              <summary className="cursor-pointer font-black">{question}</summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#e9dfc8] bg-white px-4 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Syberspace Solutions. Website systems for growing Nigerian businesses.
      </footer>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Message Syberspace on WhatsApp"
        className="fixed bottom-4 left-4 right-4 z-50 inline-flex items-center justify-center gap-2 rounded-xl bg-[#16a34a] px-5 py-3.5 text-sm font-black text-white shadow-2xl sm:hidden"
      >
        <CustomIcon name="whatsapp" className="h-5 w-5" /> Get a free page review
      </a>
    </main>
  );
}
