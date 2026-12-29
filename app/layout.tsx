import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import MetaPixel from "@/components/MetaPixel";

const SITE_URL = "https://syberspacesolutions.live";
const title = "Syberspace Solutions — IT Consulting & Technology Solutions";
const description = "Practical IT consulting, software development, AI automation, cloud infrastructure, and technical support for ambitious businesses in Nigeria, Africa, and internationally.";

export const metadata: Metadata = {
  metadataBase:new URL(SITE_URL), title:{ default:title, template:"%s | Syberspace Solutions" }, description,
  keywords:["IT consulting Nigeria","technology consulting Africa","custom software development Nigeria","digital transformation consulting","AI consulting Nigeria","cloud infrastructure Nigeria","Syberspace Solutions"],
  authors:[{name:"Syberspace Solutions",url:SITE_URL}], creator:"Syberspace Solutions", publisher:"Syberspace Solutions", category:"Technology consulting",
  alternates:{canonical:SITE_URL}, openGraph:{type:"website",locale:"en_NG",url:SITE_URL,siteName:"Syberspace Solutions",title,description,images:[{url:"/opengraph-image",width:1200,height:630,alt:"Syberspace Solutions — Technology. Strategy. Growth."}]},
  twitter:{card:"summary_large_image",title,description,images:["/opengraph-image"]}, robots:{index:true,follow:true,googleBot:{index:true,follow:true,"max-image-preview":"large","max-snippet":-1,"max-video-preview":-1}},
  verification:{google:process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? ""}, icons:{icon:[{url:"/icon.svg",type:"image/svg+xml"}],shortcut:"/icon.svg",apple:"/icon.svg"}, manifest:"/manifest.webmanifest",
};
export const viewport: Viewport = { themeColor:"#101D35", width:"device-width", initialScale:1 };

export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body><a className="sr-only focus:not-sr-only" href="#main-content">Skip to content</a><Script id="microsoft-clarity" strategy="afterInteractive" dangerouslySetInnerHTML={{__html:`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","xkjdbfj3md");`}}/><MetaPixel/>{children}</body></html>; }
