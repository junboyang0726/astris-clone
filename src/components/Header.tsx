import { useEffect, useState } from "react";
import { Link } from "../router";
import { useLang } from "../LangContext";

export function Header({ navigate }: { navigate: (to: string) => void }) {
  const { t, toggleLang, lang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Force nav labels to update when lang changes
  const [navLabels, setNavLabels] = useState({
    inspiration: t.nav.inspiration,
    gemLibrary: t.nav.gemLibrary,
    encyclopedia: t.nav.encyclopedia,
    articles: t.nav.articles,
    reviews: t.nav.reviews,
    guide: t.nav.guide,
    language: t.nav.language,
    startDesigning: t.nav.startDesigning,
  });

  useEffect(() => {
    setNavLabels({
      inspiration: t.nav.inspiration,
      gemLibrary: t.nav.gemLibrary,
      encyclopedia: t.nav.encyclopedia,
      articles: t.nav.articles,
      reviews: t.nav.reviews,
      guide: t.nav.guide,
      language: t.nav.language,
      startDesigning: t.nav.startDesigning,
    });
  }, [lang, t]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="bg-ink text-paper text-center text-[11px] tracking-[0.25em] uppercase py-2.5 font-medium">
        Free Shipping on Every Order — No code needed
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-paper/90 backdrop-blur-md border-b border-ink/10"
            : "bg-paper/40 backdrop-blur-sm"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Link to="/" className="group flex items-center">
              <h1 className="font-sans font-bold text-ink uppercase tracking-[0.4em] text-base lg:text-lg leading-tight transition-transform group-hover:scale-105">
                ASTRIS
              </h1>
            </Link>

            <nav className="hidden lg:flex items-center gap-7">
              <NavLink to="/gallery" label={navLabels.inspiration} />
              <NavLink to="/gem-library" label={navLabels.gemLibrary} />
              <NavLink to="/encyclopedia" label={navLabels.encyclopedia} />
              <NavLink to="/articles" label={navLabels.articles} />
              <NavLink to="/reviews" label={navLabels.reviews} />
              <NavLink to="/guide" label={navLabels.guide} />
            </nav>

            <div className="flex items-center gap-4">
              <button
                onClick={toggleLang}
                className="hidden lg:block text-[12px] font-medium text-ink/60 hover:text-ink tracking-[0.2em] uppercase transition-colors"
              >
                {navLabels.language}
              </button>
              <button
                onClick={() => navigate("/designer")}
                className="text-[11px] lg:text-xs font-semibold tracking-[0.2em] uppercase px-4 lg:px-5 py-2.5 lg:py-3 bg-ink text-paper rounded-full hover:bg-rose transition-colors duration-300"
              >
                {navLabels.startDesigning}
              </button>
              <button
                className="lg:hidden p-2"
                onClick={() => setMenuOpen((v) => !v)}
                aria-label="Menu"
              >
                <div className="space-y-1.5">
                  <span className={`block w-5 h-px bg-ink transition-transform ${menuOpen ? "translate-y-1.5 rotate-45" : ""}`} />
                  <span className={`block w-5 h-px bg-ink transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
                  <span className={`block w-5 h-px bg-ink transition-transform ${menuOpen ? "-translate-y-1.5 -rotate-45" : ""}`} />
                </div>
              </button>
            </div>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden bg-paper border-t border-ink/10">
            <nav className="flex flex-col px-4 py-2">
              <MobileNavLink to="/gallery" label={navLabels.inspiration} onClick={() => setMenuOpen(false)} />
              <MobileNavLink to="/gem-library" label={navLabels.gemLibrary} onClick={() => setMenuOpen(false)} />
              <MobileNavLink to="/encyclopedia" label={navLabels.encyclopedia} onClick={() => setMenuOpen(false)} />
              <MobileNavLink to="/articles" label={navLabels.articles} onClick={() => setMenuOpen(false)} />
              <MobileNavLink to="/reviews" label={navLabels.reviews} onClick={() => setMenuOpen(false)} />
              <MobileNavLink to="/guide" label={navLabels.guide} onClick={() => setMenuOpen(false)} />
              <button
                onClick={() => {
                  toggleLang();
                  setMenuOpen(false);
                }}
                className="py-3 text-sm font-medium text-ink/60 tracking-[0.1em] uppercase text-left"
              >
                {navLabels.language}
              </button>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}

function NavLink({ to, label }: { to: string; label: string }) {
  return (
    <Link
      to={to}
      className="text-[12px] font-medium text-ink/80 hover:text-ink tracking-[0.15em] uppercase transition-colors relative group"
    >
      {label}
      <span className="absolute -bottom-1 left-0 right-0 h-px bg-ink scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
    </Link>
  );
}

function MobileNavLink({ to, label, onClick }: { to: string; label: string; onClick: () => void }) {
  return (
    <Link
      to={to}
      className="py-3 text-sm font-medium text-ink/80 tracking-[0.1em] uppercase border-b border-ink/5"
      onClick={onClick}
    >
      {label}
    </Link>
  );
}