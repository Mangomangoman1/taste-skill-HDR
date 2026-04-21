"use client";

import { motion } from "framer-motion";
import { Star, ShieldCheck, Clock, ChatTeardropText } from "@phosphor-icons/react";

const reviews = [
  {
    name: "Margo T.",
    location: "Ketchum, ID",
    text: "Cracked my iPhone screen skiing at Sun Valley. Dropped it off at lunch, picked it up fixed by 4. Honest price, no upsell.",
  },
  {
    name: "Derek L.",
    location: "Boise, ID",
    text: "Mailed in a dead MacBook from Boise. Got a clear quote within 24 hours of delivery. Fixed and back in 3 days.",
  },
  {
    name: "Sarah K.",
    location: "Hailey, ID",
    text: "Third time using them. My kid's iPad, my laptop, now my husband's phone. Consistent, fast, fair.",
  },
];

const stats = [
  { icon: Star, value: "4.9", label: "Google rating" },
  { icon: ShieldCheck, value: "90-day", label: "Repair warranty" },
  { icon: Clock, value: "Same day", label: "Most screen fixes" },
  { icon: ChatTeardropText, value: "No fix", label: "No fee policy" },
];

export default function TrustSection() {
  const spring = { type: "spring" as const, stiffness: 100, damping: 20 };

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-[#0a0f1a] py-24 text-white md:py-32"
    >
      {/* Subtle radial glow */}
      <div className="pointer-events-none absolute -top-1/3 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-[#059669]/8 blur-[160px]" />

      <div className="relative mx-auto max-w-[1400px] px-6">
        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={spring}
          className="mb-20 grid grid-cols-2 gap-6 border-b border-white/10 pb-14 sm:grid-cols-4 sm:gap-10"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, ...spring }}
              className="flex flex-col gap-1.5"
            >
              <stat.icon
                weight="duotone"
                className="mb-1 h-5 w-5 text-[#059669]"
              />
              <p className="text-2xl font-semibold tracking-tight tabular-nums">
                {stat.value}
              </p>
              <p className="text-sm text-[#64748b]">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={spring}
          className="mb-12"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#059669]">
            Real reviews
          </p>
          <h2 className="max-w-[20ch] text-3xl font-semibold tracking-tight leading-tight md:text-5xl">
            What people in Idaho say
          </h2>
        </motion.div>

        {/* Reviews — no equal 3-col cards, use asymmetric grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ ...spring, delay: i * 0.1 }}
              className={`rounded-[2rem] border border-white/[0.06] bg-white/[0.03] p-8 backdrop-blur-sm transition-colors duration-300 hover:bg-white/[0.06] ${
                i === 1 ? "md:col-span-5" : "md:col-span-7"
              }`}
            >
              <div className="mb-4 flex gap-1">
                {[...Array(5)].map((_, j) => (
                  <Star
                    key={j}
                    weight="fill"
                    className="h-3.5 w-3.5 text-[#059669]"
                  />
                ))}
              </div>
              <p className="mb-6 text-[15px] leading-[1.7] text-[#cbd5e1]">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-white">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold">{review.name}</p>
                  <p className="text-xs text-[#64748b]">{review.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
