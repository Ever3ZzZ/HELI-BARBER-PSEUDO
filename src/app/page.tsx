import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Cta } from "@/components/Cta";
import { Cursor } from "@/components/Cursor";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Preloader } from "@/components/Preloader";
import { Prices } from "@/components/Prices";
import { Testimonial } from "@/components/Testimonial";
import { Why } from "@/components/Why";
import { SITE } from "@/data/site";

/**
 * Главная (и единственная) страница — серверный компонент,
 * который просто собирает секции в нужном порядке.
 */

/* Структурированные данные Schema.org — помогают Google показывать
   адрес, часы и телефон прямо в результатах поиска */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BarberShop",
  name: SITE.name,
  telephone: SITE.phoneHref.replace("tel:", ""),
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    postalCode: SITE.address.zip,
    addressLocality: SITE.address.city,
    addressCountry: "DE",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "17:00",
    },
  ],
  sameAs: [SITE.instagramUrl],
  priceRange: "€",
} as const;

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Preloader />
      <Cursor />
      <Header />

      <main>
        <Hero />
        <Marquee />
        <About />
        <Prices />
        <Gallery />
        <Why />
        <Testimonial />
        <Contact />
        <Cta />
      </main>

      <Footer />
    </>
  );
}
