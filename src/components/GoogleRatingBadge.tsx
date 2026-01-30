"use client";

import { motion } from "framer-motion";

const stars = [1, 2, 3, 4, 5];

export default function GoogleRatingBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="inline-flex items-center gap-2 rounded-xl border border-navy/20 bg-white px-4 py-3 shadow-sm"
    >
      <div className="flex gap-0.5">
        {stars.map((i) => (
          <svg
            key={i}
            className="h-5 w-5 text-amber-400"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <span className="font-body text-sm font-semibold text-slate">5.0</span>
      <span className="font-body text-sm text-slate/80">on Google Maps</span>
    </motion.div>
  );
}
