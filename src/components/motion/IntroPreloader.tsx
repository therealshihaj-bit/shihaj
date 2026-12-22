'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const SESSION_KEY = 'shihaj_intro_seen';

export function IntroPreloader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === '1') {
        return;
      }
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage restrictions
    }

    setVisible(true);
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1050);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Site introduction"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0B0B0A] px-6 py-8 text-canvas sm:px-10"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-widest text-canvas/60">
              Digital Growth Studio
            </span>
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="rounded-full border border-canvas/25 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider text-canvas/80 transition-colors hover:border-accent-bright hover:text-accent-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
            >
              Skip
            </button>
          </div>

          <div className="my-auto">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-baseline gap-3"
            >
              <span className="text-5xl font-semibold tracking-tightest text-canvas sm:text-7xl">
                Shihaj
              </span>
              <span className="h-3 w-3 rounded-full bg-accent-bright" aria-hidden="true" />
            </motion.div>
            <div className="mt-6 h-[2px] w-full max-w-md overflow-hidden rounded-full bg-canvas/15">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'left center' }}
                className="h-full w-full bg-accent-bright"
              />
            </div>
          </div>

          <div className="font-mono text-xs text-canvas/50">
            Strategy &bull; Web &bull; Search &bull; Paid Media
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
