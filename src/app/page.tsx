"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ConsultationModal from "@/components/ConsultationModal";
import GoogleRatingBadge from "@/components/GoogleRatingBadge";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <main className="min-h-screen">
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
              Expert Recruitment and HR Solutions in Finland
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-body mt-6 max-w-2xl mx-auto text-slate/80 text-lg sm:text-xl"
            >
              Trusted staffing and human resources partner for Finnish businesses.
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
                Book a Consultation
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
                Why choose VPS?
              </h2>
              <p className="font-body mx-auto mt-4 max-w-2xl text-center text-slate/80">
                We combine local expertise with a personal approach to recruitment and HR.
              </p>
            </ScrollReveal>
            <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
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
              ].map((item, i) => (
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
                Your partner in recruitment and HR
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
                  &ldquo;VPS understood our needs from day one and delivered excellent candidates. Professional, responsive, and a real partner in our growth.&rdquo;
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
                      HR Director, Finnish company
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
                  Office Hours
                </h2>
                <div className="mt-6 space-y-3">
                  <div className="flex justify-between font-body text-slate">
                    <span>Monday – Friday</span>
                    <span className="font-medium">08:30 – 16:30</span>
                  </div>
                  <div className="flex justify-between font-body text-slate/70">
                    <span>Saturday – Sunday</span>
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
                Ready to work with us?
              </h2>
              <p className="font-body mt-4 text-slate/80">
                Schedule a consultation to discuss your recruitment and HR needs.
              </p>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="mt-8 rounded-lg bg-navy px-8 py-4 font-body text-sm font-semibold text-white transition hover:bg-navy/90 focus:outline-none focus:ring-2 focus:ring-navy focus:ring-offset-2"
              >
                Book a Consultation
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
