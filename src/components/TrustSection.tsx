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
  return (
    <section id="reviews" className="relative bg-[#0f172a] py-24 text-white md:py-32">
      <div className="mx-auto max-w-[1400px] px-6">
        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="mb-20 grid grid-cols-2 gap-8 border-b border-white/10 pb-16 md:grid-cols-4"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: "spring", stiffness: 100, damping: 20 }}
              className="flex flex-col gap-2"
            >
              <stat.icon weight="duotone" className="h-6 w-6 text-[#059669]" />
              <p className="text-2xl font-semibold tracking-tight">{stat.value}</p>
              <p className="text-sm text-[#94a3b8]">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Reviews */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="mb-12"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#059669]">
            Real reviews
          </p>
          <h2 className="max-w-[20ch] text-3xl font-semibold tracking-tight leading-tight md:text-5xl">
            What people in Idaho say
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 20,
                delay: i * 0.1,
              }}
              className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-sm"
            >
              <div className="mb-4 flex gap-1">
                {[...Array(5)].map((_, j) => (
                  <Star
                    key={j}
                    weight="fill"
                    className="h-4 w-4 text-[#059669]"
                  />
                ))}
              </div>
              <p className="mb-6 text-[15px] leading-relaxed text-[#cbd5e1]">
                &ldquo;{review.text}&rdquo;
              </p>
              <div>
                <p className="text-sm font-semibold">{review.name}</p>
                <p className="text-xs text-[#64748b]">{review.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
