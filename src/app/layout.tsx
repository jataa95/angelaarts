import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope, DM_Mono } from "next/font/google";
import { site, works, faqs } from "@/content/site";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Preloader } from "@/components/Preloader";
import "lenis/dist/lenis.css";
import "./globals.css";

const serif = Fraunces({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
  display: "swap",
});
const sans = Manrope({ variable: "--font-sans", subsets: ["latin"], display: "swap" });
const mono = DM_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "500"], display: "swap" });

const title = `${site.name} — Figurative painter, ${site.place}`;
const description =
  "Omozuapo Angela Omoalukhe is a figurative impressionist painter whose swirl-line figures draw from African heritage to explore identity, vulnerability and human connection. View the works, step into the studio, or commission a painting.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s — ${site.name}` },
  description,
  keywords: ["Angela Omoalukhe", "Omozuapo Angela Omoalukhe", "angelaart61", "Nigerian painter", "figurative painting", "swirl lines", "African contemporary art", "acrylic on canvas", "commission a painting"],
  authors: [{ name: site.fullName }],
  openGraph: { title, description, url: site.url, siteName: site.brand, type: "website", locale: "en_NG" },
  twitter: { card: "summary_large_image", title, description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#0B1418" };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: site.fullName,
      alternateName: site.name,
      jobTitle: "Visual artist",
      description,
      url: site.url,
      sameAs: [site.instagram.href],
    },
    ...works.map((w) => ({
      "@type": "VisualArtwork",
      name: w.title,
      artform: "Painting",
      artMedium: w.medium,
      creator: { "@type": "Person", name: site.fullName },
      image: `${site.url}${w.image}`,
      ...(w.year !== "—" ? { dateCreated: w.year } : {}),
    })),
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(!sessionStorage.getItem("angela-intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("preloading")}catch(e){}`,
          }}
        />
      </head>
      <body>
        <Preloader />
        <SmoothScroll />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
