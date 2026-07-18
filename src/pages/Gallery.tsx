import { useMemo, useState } from "react";
import { Link } from "../router";
import { DESIGNS } from "../data";
import { Sparkles, Flame, Clock, TrendingUp } from "lucide-react";

const FILTERS = [
  { id: "all", label: "All Designs", icon: Sparkles },
  { id: "fresh", label: "Fresh Drops", icon: Clock },
  { id: "remixed", label: "Most Remixed", icon: TrendingUp },
  { id: "hot", label: "Heating Up", icon: Flame },
];

export function Gallery({ navigate }: { navigate: (to: string) => void }) {
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(1);

  // Pad the gallery with repeated designs to simulate 778 community designs
  const pool = useMemo(() => {
    const out: typeof DESIGNS = [];
    for (let i = 0; i < 24; i++) {
      const d = DESIGNS[i % DESIGNS.length];
      out.push({
        ...d,
        id: `${d.id}-${i}`,
        name: i < DESIGNS.length ? d.name : i % 3 === 0 ? "untitled" : d.name,
        author: i < DESIGNS.length ? d.author : ["山不语", "Them", "Jessica_B", "Aureliu0", "Guest"][i % 5],
        date: ["Jul 17", "Jul 16", "Jul 14", "Jul 13", "Jul 12", "Mar 27", "Mar 19", "Mar 11", "Mar 7", "Mar 3"][i % 10],
        viewCount: Math.floor(d.viewCount * (0.3 + (i % 5) * 0.4)),
        cloneCount: Math.floor(d.cloneCount * (0.2 + (i % 4) * 0.3)),
        price: +(d.price + (i % 7) - 3).toFixed(2),
        originalPrice: +(d.originalPrice + (i % 7) - 3).toFixed(2),
      });
    }
    return out;
  }, []);

  const PER_PAGE = 12;
  const pages = Math.ceil(pool.length / PER_PAGE);
  const shown = pool.slice(0, page * PER_PAGE);

  return (
    <div className="bg-paper min-h-screen">
      {/* Header */}
      <section className="pt-12 lg:pt-20 pb-8 lg:pb-12">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-ink/40 text-xs tracking-[0.4em] uppercase mb-3 font-medium">Community Designs</p>
              <h1 className="font-serif text-ink text-4xl lg:text-6xl leading-tight">Gallery Square</h1>
              <p className="text-ink/50 text-sm mt-4 max-w-xl leading-relaxed">
                A living shelf of bracelet ideas from ASTRIS makers, built for browsing, remixing, and finding the design that finally feels like yours.
              </p>
            </div>
            <div className="flex flex-wrap gap-6 lg:gap-8">
              <Stat n="778" label="shared" />
              <Stat n="51k" label="page views" />
              <Stat n="664" label="remixes" />
            </div>
          </div>

          {/* CTA row */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              onClick={() => navigate("/designer")}
              className="px-6 py-3 bg-ink text-paper rounded-full text-xs font-semibold tracking-[0.2em] uppercase hover:bg-rose transition-colors"
            >
              Start Designing
            </button>
            <button className="px-6 py-3 border border-ink/15 text-ink rounded-full text-xs font-semibold tracking-[0.2em] uppercase hover:bg-ink/5 transition-colors">
              See Remixes
            </button>
          </div>
        </div>
      </section>

      {/* Weekly Spark banner */}
      <section className="py-6">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-violet/15 via-paper to-rose/10 p-8 lg:p-12 border border-ink/5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <p className="text-ink/40 text-xs tracking-[0.3em] uppercase mb-2 font-medium">Weekly Spark</p>
                <h2 className="font-serif text-3xl lg:text-4xl text-ink mb-2">Moonlit Calm</h2>
                <p className="text-ink/60 text-sm">Cool quartz, silver flashes, and one grounding stone.</p>
                <div className="flex gap-2 mt-4 text-[11px] tracking-wide text-ink/50">
                  <span className="px-3 py-1 rounded-full bg-white/60">clear quartz</span>
                  <span className="px-3 py-1 rounded-full bg-white/60">moonstone</span>
                  <span className="px-3 py-1 rounded-full bg-white/60">smoky anchor</span>
                </div>
              </div>
              <button
                onClick={() => navigate("/designer")}
                className="px-6 py-3 bg-ink text-paper rounded-full text-xs font-semibold tracking-[0.2em] uppercase hover:bg-rose transition-colors shrink-0"
              >
                Try This Spark
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-16 lg:top-20 z-30 bg-paper/90 backdrop-blur-md border-y border-ink/8 py-4">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-colors ${
                filter === f.id
                  ? "bg-ink text-paper"
                  : "text-ink/60 hover:bg-ink/5"
              }`}
            >
              <f.icon className="w-3.5 h-3.5" />
              {f.label}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="py-10 lg:py-14">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <p className="text-ink/40 text-xs mb-6">{pool.length} community designs</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {shown.map((d) => (
              <DesignCard key={d.id} design={d} />
            ))}
          </div>

          {page < pages && (
            <div className="text-center mt-12">
              <button
                onClick={() => setPage((p) => p + 1)}
                className="px-8 py-3.5 border border-ink/15 text-ink rounded-full text-xs font-semibold tracking-[0.2em] uppercase hover:bg-ink hover:text-paper transition-colors"
              >
                Load More
              </button>
            </div>
          )}

          {/* Pagination */}
          <div className="flex items-center justify-center gap-2 mt-10 text-sm">
            <button className="px-3 py-2 text-ink/50 hover:text-ink" disabled={page === 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>Previous</button>
            {Array.from({ length: Math.min(pages, 5) }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`w-9 h-9 rounded-full text-sm transition-colors ${
                  page === i + 1 ? "bg-ink text-paper" : "text-ink/60 hover:bg-ink/5"
                }`}
              >
                {i + 1}
              </button>
            ))}
            <span className="text-ink/40 px-2">...</span>
            <span className="text-ink/50 px-2">{page} / {pages}</span>
            <button className="px-3 py-2 text-ink/50 hover:text-ink" disabled={page === pages} onClick={() => setPage((p) => Math.min(pages, p + 1))}>Next</button>
          </div>
        </div>
      </section>
    </div>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <p className="font-serif text-2xl lg:text-3xl text-ink">{n}</p>
      <p className="text-ink/40 text-xs tracking-wide uppercase">{label}</p>
    </div>
  );
}

function DesignCard({ design }: { design: typeof DESIGNS[number] }) {
  return (
    <Link to={`/product/${design.slug}`} className="group block">
      <div className="relative aspect-square rounded-2xl overflow-hidden bg-white mb-3">
        <img
          src={design.images[0]}
          alt={design.imageAlt}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />
        <div className="absolute top-2.5 left-2.5 bg-rose text-paper text-[10px] font-semibold tracking-wider px-2 py-0.5 rounded-full">
          -{design.discountRate}%
        </div>
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/10 transition-colors duration-300 flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100">
          <span className="px-4 py-2 bg-paper/90 backdrop-blur-sm rounded-full text-[10px] font-semibold tracking-[0.2em] uppercase text-ink">
            Remix This
          </span>
        </div>
      </div>
      <div className="px-1">
        <h3 className="font-serif text-base lg:text-lg text-ink mb-1 group-hover:text-rose transition-colors line-clamp-1">
          {design.name}
        </h3>
        <p className="text-ink/40 text-xs mb-1.5">{design.author} · {design.date}</p>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-ink font-semibold text-sm">${design.price.toFixed(2)}</span>
          <span className="text-ink/40 text-xs line-through">${design.originalPrice.toFixed(2)}</span>
          <span className="text-ink/30 text-xs">-{design.discountRate}%</span>
        </div>
        <div className="flex items-center gap-3 text-ink/40 text-[11px]">
          <span>{design.viewCount.toLocaleString()} views</span>
          <span>·</span>
          <span>{design.cloneCount} remixes</span>
        </div>
      </div>
    </Link>
  );
}
