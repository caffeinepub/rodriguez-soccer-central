import { Zap } from "lucide-react";
import { FooterTicker } from "./FooterTicker";

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer>
      <FooterTicker />
      <div
        className="border-t py-6"
        style={{
          background: "oklch(0.08 0.012 265)",
          borderColor: "oklch(0.2 0.02 265)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-live-green/20 border border-live-green/40 flex items-center justify-center">
              <Zap className="w-3 h-3 text-live-green" fill="currentColor" />
            </div>
            <span className="font-display font-black text-sm uppercase tracking-widest text-foreground">
              Rodriguez Soccer Central
            </span>
          </div>

          {/* Owner + copyright */}
          <div className="flex flex-col items-center gap-1 text-center">
            <p className="text-xs text-muted-foreground">
              Powered by{" "}
              <span className="text-live-green font-semibold">
                Dyland Rodriguez
              </span>{" "}
              ⚽
            </p>
            <p className="text-xs text-muted-foreground">
              © {year}. Built with ❤️ using{" "}
              <a
                href={caffeineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-live-green hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>

          {/* Tagline */}
          <p className="text-xs text-muted-foreground text-right hidden sm:block">
            The Ultimate European Soccer Hub
          </p>
        </div>
      </div>
    </footer>
  );
}
