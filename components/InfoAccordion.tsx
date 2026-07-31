"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";

export interface AccordionItem {
  title: string;
  content: ReactNode;
}

interface InfoAccordionProps {
  items: AccordionItem[];
  /** Index open by default; -1 for all closed */
  defaultOpen?: number;
}

export default function InfoAccordion({ items, defaultOpen = 0 }: InfoAccordionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(
    defaultOpen >= 0 ? defaultOpen : null,
  );

  return (
    <div className="divide-y divide-khaki-light/50 border-y border-khaki-light/50">
      {items.map((item, i) => {
        const open = openIdx === i;
        return (
          <div key={item.title}>
            <button
              type="button"
              onClick={() => setOpenIdx(open ? null : i)}
              className="flex w-full items-center justify-between py-5 text-left"
              aria-expanded={open}
            >
              <span className="font-serif text-lg text-charcoal">{item.title}</span>
              <Plus
                size={16}
                strokeWidth={1.5}
                className={`shrink-0 text-olive transition-transform duration-500 ${
                  open ? "rotate-45" : ""
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-6 text-sm leading-relaxed text-charcoal/70">
                    {item.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
