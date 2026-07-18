import { useMemo, useState } from "react";
import { Link } from "../router";
import { DESIGNS, PRODUCT_DETAIL_TABS, BEAD_BY_CODE } from "../data";
import { BraceletStrand, Bead } from "../components/Bead";
import { Star, ArrowLeft, ArrowRight, ShoppingBag, RefreshCw, Sparkles } from "lucide-react";

export function Product({ slug, navigate }: { slug: string; navigate: (to: string) => void }) {
  const design = useMemo(() => DESIGNS.find((d) => d.slug === slug), [slug]);
  const [activeImg, setActiveImg] = useState(0);
  const [tab, setTab] = useState(0);
  const [size, setSize] = useState(155);

  if (!design) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <p className="font-serif text-2xl text-ink">Design not found</p>
        <Link to="/gallery" className="text-rose text-sm underline">Back to gallery</Link>
      </div>
    );
  }

  const images = [...design.images, ...PRODUCT_DETAIL_TABS];
  const related = DESIGNS.filter((d) => d.slug !== slug).slice(0, 4);

  return (
    <div className="bg-paper">
      {/* Breadcrumb */}
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 pt-6 pb-2">
        <div className="flex items-center gap-2 text-xs text-ink/50">
          <Link to="/" className="hover:text-ink">Home</Link>
          <span>/</span>
          <Link to="/gallery" className="hover:text-ink">Gallery</Link>
          <span>/</span>
          <span className="text-ink">{design.name}</span>
        </div>
      </div>

      {/* Main */}
      <section className="max-w-[1400px] mx-auto px-4 lg:px-8 py-8 lg:py-12 grid lg:grid-cols-2 gap-8 lg:gap-16">
        {/* Image column */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-white mb-4">
            <img
              key={activeImg}
              src={images[activeImg]}
              alt={design.imageAlt}
              className="w-full h-full object-cover fade-up"
            />
            <div className="absolute top-4 left-4 bg-rose text-paper text-xs font-semibold tracking-wider px-3 py-1.5 rounded-full">
              -{design.discountRate}%
            </div>
            <button
              onClick={() => setActiveImg((a) => (a - 1 + images.length) % images.length)}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-paper/80 backdrop-blur flex items-center justify-center hover:bg-paper transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-ink" />
            </button>
            <button
              onClick={() => setActiveImg((a) => (a + 1) % images.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-paper/80 backdrop-blur flex items-center justify-center hover:bg-paper transition-colors"
            >
              <ArrowRight className="w-4 h-4 text-ink" />
            </button>
          </div>
          {/* Thumbnails */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {images.map((src, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={`shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors ${
                  i === activeImg ? "border-ink" : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <img src={src} alt="" className="w-full h-full object-cover" loading="lazy" />
              </button>
            ))}
          </div>
        </div>

        {/* Info column */}
        <div>
          <p className="text-ink/40 text-xs tracking-[0.3em] uppercase mb-3 font-medium">ASTRIS Original</p>
          <h1 className="font-serif text-ink text-4xl lg:text-5xl mb-4 leading-tight">{design.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, j) => (
                <Star key={j} className="w-4 h-4 text-gold fill-gold" />
              ))}
            </div>
            <span className="text-ink/50 text-sm">{design.viewCount.toLocaleString()} views · {design.cloneCount} remixes</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-8 pb-8 border-b border-ink/10">
            <span className="font-serif text-4xl text-ink">${design.price.toFixed(2)}</span>
            <span className="text-ink/40 text-lg line-through">${design.originalPrice.toFixed(2)}</span>
            <span className="bg-rose/10 text-rose text-xs font-semibold px-2.5 py-1 rounded-full">Save {design.discountRate}%</span>
          </div>

          {/* Story */}
          <div className="mb-8">
            <h3 className="text-xs tracking-[0.3em] uppercase text-ink/40 mb-3 font-medium">The Story</h3>
            <p className="text-ink/80 text-base leading-relaxed">{design.story}</p>
          </div>

          {/* Bracelet preview */}
          <div className="mb-8 p-6 rounded-2xl bg-white border border-ink/8">
            <h3 className="text-xs tracking-[0.3em] uppercase text-ink/40 mb-4 font-medium">Your Design</h3>
            <BraceletStrand beads={design.beads} beadSize={32} className="py-3" />
            <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-ink/8">
              {Array.from(new Set(design.beads)).map((code) => {
                const m = BEAD_BY_CODE[code];
                return (
                  <span key={code} className="flex items-center gap-1.5 text-xs text-ink/60 bg-ink/5 px-2.5 py-1 rounded-full">
                    <Bead code={code} size={14} />
                    {m?.name}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Size selector */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs tracking-[0.3em] uppercase text-ink/40 font-medium">Wrist Size</h3>
              <span className="text-sm text-ink font-medium">{size}mm · {(size / 10).toFixed(1)}cm</span>
            </div>
            <input
              type="range"
              min={130}
              max={200}
              step={5}
              value={size}
              onChange={(e) => setSize(+e.target.value)}
              className="w-full"
            />
            <div className="flex justify-between text-[11px] text-ink/40 mt-1">
              <span>130mm</span>
              <span>200mm</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <button className="flex-1 flex items-center justify-center gap-2 px-7 py-4 bg-ink text-paper rounded-full text-xs font-semibold tracking-[0.2em] uppercase hover:bg-rose transition-colors duration-300">
              <ShoppingBag className="w-4 h-4" />
              Add to Cart · ${design.price.toFixed(2)}
            </button>
            <button
              onClick={() => navigate("/designer")}
              className="flex-1 flex items-center justify-center gap-2 px-7 py-4 border border-ink/15 text-ink rounded-full text-xs font-semibold tracking-[0.2em] uppercase hover:bg-ink/5 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Remix This Design
            </button>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3 mb-8">
            {[
              { icon: Sparkles, label: "Ethically sourced" },
              { icon: ShoppingBag, label: "Free shipping" },
              { icon: RefreshCw, label: "30-day returns" },
            ].map((b, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-2 p-3 rounded-xl bg-white border border-ink/5">
                <b.icon className="w-5 h-5 text-ink/60" strokeWidth={1.5} />
                <span className="text-[11px] text-ink/60 leading-tight">{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1100px] mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-ink/40 text-xs tracking-[0.4em] uppercase mb-3 font-medium">The Meaning</p>
            <h2 className="font-serif text-ink text-3xl lg:text-5xl">Stones & Their Powers</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {design.features.map((f, i) => (
              <div key={i} className="p-7 rounded-2xl bg-paper border border-ink/8">
                <div className="w-10 h-10 rounded-full bg-ink/5 flex items-center justify-center mb-5 font-serif text-ink text-lg">
                  {i + 1}
                </div>
                <h3 className="font-serif text-xl text-ink mb-3 leading-snug">{f.title}</h3>
                <p className="text-ink/60 text-sm leading-relaxed">{f.content}</p>
              </div>
            ))}
          </div>

          {/* Concept */}
          <div className="mt-12 p-8 lg:p-12 rounded-3xl bg-gradient-to-br from-ink to-ink/90 text-paper text-center">
            <p className="text-paper/50 text-xs tracking-[0.3em] uppercase mb-4 font-medium">The Concept</p>
            <p className="font-serif text-2xl lg:text-3xl leading-relaxed max-w-2xl mx-auto">{design.concept}</p>
          </div>
        </div>
      </section>

      {/* Detail tabs */}
      <section className="py-16 lg:py-24 bg-paper">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-ink/40 text-xs tracking-[0.4em] uppercase mb-3 font-medium">Craftsmanship</p>
            <h2 className="font-serif text-ink text-3xl lg:text-5xl">Made by Hand</h2>
          </div>
          <div className="flex justify-center gap-2 mb-8 flex-wrap">
            {["Materials", "Sizing", "Crafting", "Care", "Packaging"].map((t, i) => (
              <button
                key={i}
                onClick={() => setTab(i)}
                className={`px-5 py-2.5 rounded-full text-xs font-medium tracking-wide transition-colors ${
                  tab === i ? "bg-ink text-paper" : "text-ink/60 hover:bg-ink/5"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="rounded-3xl overflow-hidden bg-white max-w-3xl mx-auto">
            <img src={PRODUCT_DETAIL_TABS[tab % PRODUCT_DETAIL_TABS.length]} alt="" className="w-full" />
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <h2 className="font-serif text-ink text-3xl lg:text-4xl">You May Also Love</h2>
            <button onClick={() => navigate("/gallery")} className="text-xs font-semibold tracking-[0.2em] uppercase text-ink hover:text-rose transition-colors flex items-center gap-1.5">
              View All <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {related.map((d) => (
              <Link key={d.id} to={`/product/${d.slug}`} className="group block">
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-paper mb-3">
                  <img src={d.images[0]} alt={d.imageAlt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                </div>
                <h3 className="font-serif text-base text-ink group-hover:text-rose transition-colors">{d.name}</h3>
                <p className="text-ink font-semibold text-sm mt-0.5">${d.price.toFixed(2)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
