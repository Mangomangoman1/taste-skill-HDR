"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { Wrench, Phone, X, List } from "@phosphor-icons/react";

function MagneticCallButton({ mobile = false }: { mobile?: boolean }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useTransform(x, [-20, 0, 20], [0.97, 1, 1.02]);

  const handleMouse = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      x.set((e.clientX - centerX) * 0.15);
      y.set((e.clientY - centerY) * 0.15);
    },
    [x, y]
  );

  const handleLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <motion.a
      href="tel:+12087205822"
      style={{ x, y, scale }}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      whileTap={{ scale: 0.96 }}
      className={
        mobile
          ? "flex items-center justify-center gap-2 rounded-full bg-[#059669] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(5,150,105,0.4)]"
          : "flex items-center gap-2 rounded-full bg-[#059669] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(5,150,105,0.35)]"
      }
    >
      <Phone weight="bold" className="h-4 w-4" />
      (208) 720-5822
    </motion.a>
  );
}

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
        <a
          href="#"
          className="flex items-center gap-2.5 text-[#0f172a] transition-opacity hover:opacity-80"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#059669]">
            <Wrench weight="fill" className="h-4 w-4 text-white" />
          </div>
          <span className="text-base font-semibold tracking-tight">
            Hailey Device Repair
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="relative text-sm font-medium text-[#64748b] transition-colors hover:text-[#0f172a] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-[#059669] after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
          <MagneticCallButton />
        </div>

        <button
          className="relative z-50 md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X className="h-6 w-6" weight="bold" />
          ) : (
            <List className="h-6 w-6" weight="bold" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="overflow-hidden border-t border-[#e2e8f0]/60 bg-white/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-4 px-6 py-6">
              {links.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="text-base font-medium text-[#0f172a]"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </motion.a>
              ))}
              <MagneticCallButton mobile />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
