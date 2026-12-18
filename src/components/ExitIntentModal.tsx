import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Clock, Shield } from "lucide-react";
import { track } from "@/lib/analytics";
import {
  ENGAGEMENT_MS,
  EXIT_INTENT_CONVERTED_KEY,
  EXIT_INTENT_SESSION_KEY,
  accumulateUpwardTravel,
  canArmExitIntent,
  isGenuineExitIntent,
  readFlag,
  safeStorage,
  writeFlag,
} from "@/lib/exitIntent";

/**
 * Exit-intent lead capture.
 *
 * Guards, in order:
 *   1. Reading-first routes (/insights and articles) are excluded entirely.
 *   2. Touch-only / coarse-pointer devices never see it — mobile has no
 *      meaningful "exit" gesture, and the old scroll fallback interrupted
 *      readers mid-article.
 *   3. 30 seconds of *foreground* engagement must elapse before arming.
 *   4. Only a genuine exit (pointer leaves the document at the top edge after
 *      deliberate upward travel) counts — never initial paint or route change.
 *   5. At most once per browser session; never after a confirmed lead.
 *   6. Never opens on top of another dialog.
 */
export default function ExitIntentModal() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const armedRef = useRef(false);
  const shownRef = useRef(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    track.exitIntent("exit_intent_dismissed");
  }, []);

  // A navigation must never leave the dialog mounted, and engagement restarts.
  useEffect(() => {
    setOpen(false);
    armedRef.current = false;
  }, [pathname]);

  useEffect(() => {
    if (shownRef.current) return;

    const session = safeStorage("session");
    const local = safeStorage("local");
    if (readFlag(session, EXIT_INTENT_SESSION_KEY)) return;
    if (readFlag(local, EXIT_INTENT_CONVERTED_KEY)) return;

    const pointerFine =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(hover: hover) and (pointer: fine)").matches
        : false;
    const hasTouch = (navigator.maxTouchPoints ?? 0) > 0;

    const gateBase = {
      pathname,
      seenThisSession: false,
      converted: false,
      pointerFine,
      hasTouch,
    };

    // Bail before attaching anything when the page/device is ineligible.
    if (
      !canArmExitIntent({
        ...gateBase,
        engagedMs: ENGAGEMENT_MS,
        otherDialogOpen: false,
      })
    ) {
      return;
    }

    let engagedMs = 0;
    let prevY = -1;
    let upwardTravel = 0;

    // Active engagement only: a backgrounded tab does not accrue time.
    const tick = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      engagedMs += 1000;
      if (engagedMs >= ENGAGEMENT_MS) armedRef.current = true;
    }, 1000);

    const trigger = () => {
      if (shownRef.current) return;
      shownRef.current = true;
      restoreFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      setOpen(true);
      writeFlag(session, EXIT_INTENT_SESSION_KEY);
      track.exitIntent("exit_intent_shown");
    };

    const handleMouseMove = (e: MouseEvent) => {
      upwardTravel = accumulateUpwardTravel(prevY, e.clientY, upwardTravel);
      prevY = e.clientY;
    };

    const handleMouseOut = (e: MouseEvent) => {
      if (shownRef.current) return;
      if (
        !isGenuineExitIntent(
          {
            relatedTarget: e.relatedTarget,
            clientY: e.clientY,
            upwardTravel,
          },
          armedRef.current,
        )
      ) {
        return;
      }
      // Don't stack on a cookie banner, booking widget or chat panel.
      const otherDialogOpen = Boolean(
        document.querySelector('[role="dialog"][aria-modal="true"]'),
      );
      if (
        !canArmExitIntent({
          ...gateBase,
          engagedMs,
          otherDialogOpen,
        })
      ) {
        return;
      }
      trigger();
    };

    document.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseout", handleMouseOut);

    return () => {
      window.clearInterval(tick);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseout", handleMouseOut);
    };
  }, [pathname]);

  // Escape to dismiss, focus moved into the dialog, focus restored on close.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab") return;

      const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      restoreFocusRef.current?.focus?.();
    };
  }, [open, close]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-intent-title"
        >
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden border border-zinc-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeRef}
              onClick={close}
              aria-label="Close"
              className="absolute top-4 right-4 text-muted-foreground hover:text-zinc-700 transition-colors z-10 p-2 min-h-[44px] min-w-[44px]"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="bg-[#0B1D33] px-8 py-10 text-center">
              <div className="w-14 h-14 rounded-full bg-primary/15 flex items-center justify-center mx-auto mb-5">
                <Calendar className="w-7 h-7 text-primary" />
              </div>
              <h2
                id="exit-intent-title"
                className="text-2xl md:text-3xl font-bold text-white mb-3"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Before you go—find what's holding you back.
              </h2>
              <p className="text-white/80 leading-relaxed max-w-md mx-auto">
                Start with a free 30-minute fit conversation. We'll talk through
                what's changing and what the most practical next step may be.
              </p>
            </div>

            <div className="px-8 py-8">
              <div className="flex flex-col gap-3 mb-6">
                <div className="flex items-center gap-3 text-sm text-zinc-600">
                  <Clock className="w-4 h-4 text-primary shrink-0" />
                  30 minutes. No obligation. No hard pitch.
                </div>
                <div className="flex items-center gap-3 text-sm text-zinc-600">
                  <Shield className="w-4 h-4 text-primary shrink-0" />
                  Veteran-owned. Senior fractional leadership.
                </div>
              </div>

              <Link
                to="/contact"
                onClick={() => {
                  track.discoveryCallClick("exit_intent_modal");
                  track.exitIntent("exit_intent_click");
                  close();
                }}
                className="block w-full text-center bg-primary text-black font-bold text-base px-8 py-4 rounded-full hover:bg-primary/90 transition-all hover:scale-[1.02] min-h-[48px]"
              >
                Get Clarity
              </Link>
              <p className="text-center text-xs text-muted-foreground mt-4">
                Prefer to start on your own?{" "}
                <Link
                  to="/assessments/system-health"
                  onClick={close}
                  className="text-primary font-medium hover:underline"
                >
                  Take the free system health quiz
                </Link>
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
