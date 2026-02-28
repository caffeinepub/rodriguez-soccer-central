import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Live Scores", to: "/live" },
  { label: "Results", to: "/results" },
  { label: "Tables", to: "/tables" },
  { label: "News", to: "/news" },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isActive = (to: string) =>
    to === "/" ? location.pathname === "/" : location.pathname.startsWith(to);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 border-b border-border"
      style={{
        background: "oklch(0.1 0.014 265 / 0.97)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group shrink-0">
            <div className="w-8 h-8 rounded-full bg-live-green/20 border border-live-green/40 flex items-center justify-center group-hover:bg-live-green/30 transition-colors">
              <Zap className="w-4 h-4 text-live-green" fill="currentColor" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-display font-black text-sm uppercase tracking-widest text-foreground">
                Rodriguez
              </span>
              <span className="font-display font-light text-xs uppercase tracking-[0.2em] text-live-green">
                Soccer Central
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={[
                  "relative px-4 py-2 text-sm font-display font-semibold uppercase tracking-wider transition-colors rounded-md",
                  isActive(link.to)
                    ? "text-live-green"
                    : "text-muted-foreground hover:text-foreground",
                ].join(" ")}
              >
                {isActive(link.to) && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute inset-0 rounded-md bg-live-green/10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                  />
                )}
                <span className="relative">{link.label}</span>
              </Link>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile navigation"
            className="md:hidden border-t border-border px-4 py-3 flex flex-col gap-1"
            style={{ background: "oklch(0.1 0.014 265 / 0.97)" }}
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={[
                  "px-4 py-3 text-sm font-display font-semibold uppercase tracking-wider rounded-md transition-colors",
                  isActive(link.to)
                    ? "text-live-green bg-live-green/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5",
                ].join(" ")}
              >
                {link.label}
              </Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
