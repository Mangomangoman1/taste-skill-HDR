"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wrench, Phone, X, List } from "@phosphor-icons/react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { label: "Services", href: "#services" },
    { label: "Reviews", href: "#reviews" },
    { label: "Mail-In", href: "#mailin" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 liquid-glass">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2 text-[#0f172a]">
          <Wrench weight="fill" className="h-6 w-6 text-[#059669]" />
          <span className="text-lg font-semibold tracking-tight">
            Hailey Device Repair
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-[#64748b] transition-colors hover:text-[#0f172a]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:+12087205822"
            className="flex items-center gap-2 rounded-full bg-[#059669] px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <Phone weight="bold" className="h-4 w-4" />
            (208) 720-5822
          </a>
        </div>

        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <List className="h-6 w-6" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="overflow-hidden border-t border-[#e2e8f0] bg-white md:hidden"
          >
            <div className="flex flex-col gap-4 px-6 py-6">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-base font-medium text-[#64748b]"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="tel:+12087205822"
                className="flex items-center justify-center gap-2 rounded-full bg-[#059669] px-5 py-3 text-sm font-semibold text-white"
              >
                <Phone weight="bold" className="h-4 w-4" />
                (208) 720-5822
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
