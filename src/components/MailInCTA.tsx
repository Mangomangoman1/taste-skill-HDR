"use client";

import { motion } from "framer-motion";
import { Truck, ArrowRight, Envelope } from "@phosphor-icons/react";

export default function MailInCTA() {
  return (
    <section id="mailin" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="relative overflow-hidden rounded-[2.5rem] bg-[#0f172a] p-10 md:p-16"
        >
          {/* Subtle mesh gradient background */}
          <div className="pointer-events-none absolute inset-0 opacity-20">
            <div className="absolute -top-1/2 -right-1/4 h-[600px] w-[600px] rounded-full bg-[#059669] blur-[120px]" />
            <div className="absolute -bottom-1/2 -left-1/4 h-[500px] w-[500px] rounded-full bg-[#0ea5e9] blur-[120px]" />
          </div>

          <div className="relative z-10 flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-[540px]">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#059669]/30 bg-[#059669]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#059669]">
                <Truck weight="bold" className="h-3.5 w-3.5" />
                Statewide Idaho
              </div>
              <h2 className="mb-4 text-3xl font-semibold tracking-tight leading-tight text-white md:text-4xl">
                Not near Hailey? Mail it in.
              </h2>
              <p className="text-[15px] leading-relaxed text-[#94a3b8]">
                We serve the entire state of Idaho with mail-in repair. Free
                return shipping on repairs over $100. Same honest diagnostics,
                same warranty, just a different way to get here.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:flex-row md:w-auto">
              <a
                href="mailto:repair@haileyrepair.com"
                className="group flex items-center justify-center gap-2 rounded-full bg-[#059669] px-8 py-4 text-base font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <Envelope weight="bold" className="h-5 w-5" />
                Start a mail-in repair
                <ArrowRight
                  weight="bold"
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                />
              </a>
              <a
                href="tel:+12087205822"
                className="flex items-center justify-center gap-2 rounded-full border border-white/20 px-8 py-4 text-base font-semibold text-white transition-all hover:border-white/40 hover:bg-white/5"
              >
                Call first to talk it through
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
