"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ConsultationModal from "@/components/ConsultationModal";
import GoogleRatingBadge from "@/components/GoogleRatingBadge";
import ScrollReveal from "@/components/ScrollReveal";

type Lang = "en" | "fi";

const copy: Record<
  Lang,
  {
    heroTitle: string;
    heroSubtitle: string;
    heroCta: string;
    whyTitle: string;
    whySubtitle: string;
    whyItems: { title: string; text: string }[];
    logosTagline: string;
    testimonial: string;
    testimonialRole: string;
    officeHoursTitle: string;
    officeWeekdays: string;
    officeWeekends: string;
    ctaTitle: string;
    ctaText: string;
  }
> = {
  en: {
    heroTitle: "Expert Recruitment and HR Solutions in Finland",
    heroSubtitle: "Trusted staffing and human resources partner for Finnish businesses.",
    heroCta: "Book a Consultation",
    whyTitle: "Why choose VPS?",
    whySubtitle: "We combine local expertise with a personal approach to recruitment and HR.",
    whyItems: [
      {
        title: "Local expertise",
        text: "Deep knowledge of the Finnish labour market and regulations.",
      },
      {
        title: "Personal approach",
        text: "Tailored recruitment and HR solutions for your business.",
      },
      {
        title: "Proven track record",
        text: "Trusted by companies across Finland for staffing and HR.",
      },
      {
        title: "Transparent partnership",
        text: "Clear communication and long-term support every step of the way.",
      },
    ],
    logosTagline: "Your partner in recruitment and HR",
    testimonial:
      "VPS understood our needs from day one and delivered excellent candidates. Professional, responsive, and a real partner in our growth.",
    testimonialRole: "HR Director, Finnish company",
    officeHoursTitle: "Office Hours",
    officeWeekdays: "Monday – Friday",
    officeWeekends: "Saturday – Sunday",
    ctaTitle: "Ready to work with us?",
    ctaText: "Schedule a consultation to discuss your recruitment and HR needs.",
  },
  fi: {
    heroTitle: "Asiantuntevat rekrytointi- ja HR-ratkaisut Suomessa",
    heroSubtitle: "Luotettava henkilöstö- ja HR‑kumppani suomalaisille yrityksille.",
    heroCta: "Varaa konsultaatio",
    whyTitle: "Miksi valita VPS?",
    whySubtitle:
      "Yhdistämme paikallisen työmarkkinaosaamisen henkilökohtaiseen palveluun.",
    whyItems: [
      {
        title: "Paikallinen asiantuntemus",
        text: "Syvällinen tuntemus Suomen työmarkkinoista ja lainsäädännöstä.",
      },
      {
        title: "Henkilökohtainen palvelu",
        text: "Räätälöidyt rekrytointi- ja HR‑ratkaisut yrityksesi tarpeisiin.",
      },
      {
        title: "Todistetut tulokset",
        text: "Luotettu kumppani monille suomalaisille yrityksille.",
      },
      {
        title: "Läpinäkyvä yhteistyö",
        text: "Selkeä viestintä ja pitkäjänteinen tuki jokaisessa vaiheessa.",
      },
    ],
    logosTagline: "Kumppanisi rekrytoinnissa ja HR:ssä",
    testimonial:
      "VPS ymmärsi tarpeemme heti alusta lähtien ja löysi erinomaisia ehdokkaita. Ammattimainen, reagointikykyinen ja aidosti kumppani kasvussamme.",
    testimonialRole: "HR‑johtaja, suomalainen yritys",
    officeHoursTitle: "Aukioloajat",
    officeWeekdays: "maanantai – perjantai",
    officeWeekends: "lauantai – sunnuntai",
    ctaTitle: "Valmis aloittamaan yhteistyön?",
    ctaText:
      "Varaa keskusteluaika ja käydään läpi yrityksesi rekrytointi- ja HR‑tarpeet.",
  },
};

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [lang, setLang] = useState<Lang>("en");
  const t = copy[lang];

  return (
    <>
      <main className="min-h-screen">
        {/* Navbar with language toggle */}
        <header className="border-b border-slate/10 bg-white/80 backdrop-blur-sm">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3 sm:px-8 lg:px-12">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-white sm:h-10 sm:w-10">
                <span className="font-heading text-base font-semibold sm:text-lg">
                  VPS
                </span>
              </div>
              <span className="font-heading text-sm font-semibold text-navy sm:text-base">
                VPS Henkilöstöpalvelu
              </span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate/20 bg-slate/5 p-1">
              <button
                type="button"
                onClick={() => setLang("fi")}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  lang === "fi"
                    ? "bg-navy text-white shadow-sm"
                    : "text-slate/70 hover:text-slate"
                }`}
              >
                FI
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  lang === "en"
                    ? "bg-navy text-white shadow-sm"
                    : "text-slate/70 hover:text-slate"
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </header>

        {/* Hero */}
        <section className="relative overflow-hidden bg-white px-6 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
          <div className="mx-auto max-w-4xl text-center">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-body text-sm font-medium uppercase tracking-widest text-navy sm:text-base"
            >
              VPS Henkilöstöpalvelu
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-heading mt-4 text-4xl font-semibold leading-tight text-slate sm:text-5xl lg:text-6xl"
            >
              {t.heroTitle}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-body mt-6 max-w-2xl mx-auto text-slate/80 text-lg sm:text-xl"
            >
              {t.heroSubtitle}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-6"
            >
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="rounded-lg bg-navy px-8 py-4 font-body text-sm font-semibold text-white shadow-lg transition hover:bg-navy/90 focus:outline-none focus:ring-2 focus:ring-navy focus:ring-offset-2"
              >
                {t.heroCta}
              </button>
              <GoogleRatingBadge />
            </motion.div>
          </div>
        </section>

        {/* Why Choose VPS */}
        <section className="border-t border-slate/10 bg-slate/[0.02] px-6 py-16 sm:px-8 sm:py-20 lg:px-12">
          <div className="mx-auto max-w-5xl">
            <ScrollReveal>
              <h2 className="font-heading text-center text-3xl font-semibold text-navy sm:text-4xl">
                {t.whyTitle}
              </h2>
              <p className="font-body mx-auto mt-4 max-w-2xl text-center text-slate/80">
                {t.whySubtitle}
              </p>
            </ScrollReveal>
            <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {t.whyItems.map((item, i) => (
                <ScrollReveal key={item.title} delay={i * 0.08}>
                  <li className="rounded-2xl border border-slate/10 bg-white p-6 shadow-sm">
                    <h3 className="font-heading text-lg font-semibold text-navy">
                      {item.title}
                    </h3>
                    <p className="font-body mt-3 text-sm text-slate/80 leading-relaxed">
                      {item.text}
                    </p>
                  </li>
                </ScrollReveal>
              ))}
            </ul>
          </div>
        </section>

        {/* Company logos */}
        <section className="border-t border-slate/10 bg-white px-6 py-16 sm:px-8 sm:py-20 lg:px-12">
          <div className="mx-auto max-w-5xl">
            <ScrollReveal>
              <h2 className="font-heading text-center text-2xl font-semibold text-slate sm:text-3xl">
                VPS Henkilöstöpalvelu
              </h2>
              <p className="font-body mt-2 text-center text-sm text-slate/70">
                {t.logosTagline}
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-8 sm:gap-12">
                {/* VPS logo: add /logos/vps-logo.svg (or .png) to public/ to show your logo */}
                <div className="relative flex h-16 items-center justify-center sm:h-20">
                  <div className="flex h-full items-center justify-center rounded-lg bg-navy/10 px-6">
                    <span className="font-heading text-xl font-semibold text-navy sm:text-2xl">
                      VPS
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Testimonial */}
        <section className="border-t border-slate/10 bg-slate/[0.02] px-6 py-16 sm:px-8 sm:py-20 lg:px-12">
          <div className="mx-auto max-w-3xl">
            <ScrollReveal>
              <blockquote className="rounded-2xl border border-slate/10 bg-white p-8 shadow-sm sm:p-10">
                <p className="font-body text-lg text-slate leading-relaxed sm:text-xl">
                  &ldquo;{t.testimonial}&rdquo;
                </p>
                <footer className="mt-6 flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy/10 font-heading text-lg font-semibold text-navy">
                    A
                  </div>
                  <div>
                    <cite className="font-body font-semibold text-slate not-italic">
                      Anna K.
                    </cite>
                    <p className="font-body text-sm text-slate/70">
                      {t.testimonialRole}
                    </p>
                  </div>
                </footer>
              </blockquote>
            </ScrollReveal>
          </div>
        </section>

        {/* Company Info + Office Hours */}
        <section className="border-t border-slate/10 bg-white px-6 py-16 sm:px-8 sm:py-20 lg:px-12">
          <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2 lg:gap-16">
            <ScrollReveal delay={0}>
              <div className="rounded-2xl border border-slate/10 bg-white p-8 shadow-sm">
                <h2 className="font-heading text-2xl font-semibold text-navy">
                  Contact
                </h2>
                <dl className="mt-6 space-y-4">
                  <div>
                    <dt className="font-body text-xs font-medium uppercase tracking-wider text-slate/60">
                      Email
                    </dt>
                    <dd className="mt-1">
                      <a
                        href="mailto:info@vps.fi"
                        className="font-body text-slate font-medium text-navy hover:underline"
                      >
                        info@vps.fi
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-body text-xs font-medium uppercase tracking-wider text-slate/60">
                      Phone
                    </dt>
                    <dd className="mt-1">
                      <a
                        href="tel:+35822114400"
                        className="font-body text-slate font-medium text-navy hover:underline"
                      >
                        +358 2 211 4400
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div className="rounded-2xl border border-slate/10 bg-white p-8 shadow-sm">
                <h2 className="font-heading text-2xl font-semibold text-navy">
                  {t.officeHoursTitle}
                </h2>
                <div className="mt-6 space-y-3">
                  <div className="flex justify-between font-body text-slate">
                    <span>{t.officeWeekdays}</span>
                    <span className="font-medium">08:30 – 16:30</span>
                  </div>
                  <div className="flex justify-between font-body text-slate/70">
                    <span>{t.officeWeekends}</span>
                    <span className="font-medium">Closed</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-slate/10 px-6 py-16 sm:px-8 sm:py-20 lg:px-12">
          <ScrollReveal>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-heading text-2xl font-semibold text-slate sm:text-3xl">
                {t.ctaTitle}
              </h2>
              <p className="font-body mt-4 text-slate/80">
                {t.ctaText}
              </p>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="mt-8 rounded-lg bg-navy px-8 py-4 font-body text-sm font-semibold text-white transition hover:bg-navy/90 focus:outline-none focus:ring-2 focus:ring-navy focus:ring-offset-2"
              >
                {t.heroCta}
              </button>
            </div>
          </ScrollReveal>
        </section>

        <footer className="border-t border-slate/10 bg-slate/5 px-6 py-8 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-body text-sm text-slate/70">
              © {new Date().getFullYear()} VPS Henkilöstöpalvelu
            </p>
            <div className="font-body text-sm text-slate/70">
              <a href="mailto:info@vps.fi" className="hover:text-navy">info@vps.fi</a>
              {" · "}
              <a href="tel:+35822114400" className="hover:text-navy">+358 2 211 4400</a>
            </div>
          </div>
        </footer>
      </main>

      <ConsultationModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
