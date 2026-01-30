"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Script from "next/script"; // Tan ayaa muhiim ah si uu Script-ka Calendly u shaqeeyo

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function CalendlyWidget() {
  return (
    <div className="w-full">
      {/* Script-ka dibadda ka imaanaya ee Calendly */}
      <Script 
        src="https://assets.calendly.com/assets/external/widget.js" 
        strategy="lazyOnload" 
      />
      
      {/* Halkaan waa halka uu ka muuqanayo jadwalkaaga */}
      <div 
        className="calendly-inline-widget w-full" 
        data-url="https://calendly.com/wajnamoe/30min" 
        style={{ minWidth: "320px", height: "500px" }} 
      />
    </div>
  );
}

export default function ConsultationModal({ isOpen, onClose }: ConsultationModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: "-45%" }}
            animate={{ opacity: 1, scale: 1, y: "-50%" }}
            exit={{ opacity: 0, scale: 0.96, y: "-45%" }}
            className="fixed left-1/2 top-1/2 z-50 w-full max-w-2xl -translate-x-1/2 rounded-2xl bg-white p-4 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-navy">Book an Appointment</h2>
              <button
                onClick={onClose}
                className="rounded-full p-2 text-slate-500 hover:bg-slate-100"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            {/* Halkan ayuu jadwalkaaga hadda ku jiraa */}
            <div className="overflow-hidden rounded-lg border border-slate-100">
                <CalendlyWidget />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}