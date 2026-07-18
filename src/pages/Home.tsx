import { useEffect, useRef, useState } from "react";
import { Link } from "../router";
import { DESIGNS, HERO_BANNERS, REVIEWS } from "../data";
import { Sparkles, BookOpen, Gem, Heart, Star, ArrowRight, ArrowUpRight } from "lucide-react";

export function Home({ navigate }: { navigate: (to: string) => void }) {
  return (
    <div>
      <Hero navigate={navigate} />
      <Features />
      <Trust />
      <Inspiration navigate={navigate} />
      <Reviews />
    </div>
  );
}

function Hero({ navigate }: { navigate: (to: string) => void }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % HERO_BANNERS.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative h-[88vh] min-h-[560px] w-full overflow-hidden bg-ink">
      {/* Background images */}
      {HERO_BANNERS.map((src, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: i === active ? 1 : 0 }}
        >
          <img src={src} alt="" className="w-full h-full object-cover" />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-ink/20 to-ink/60" />

      {/* Content */}
      <div className="relative h-full max-w-[1400px] mx-auto px-4 lg:px-8 flex flex-col justify-center">
        <div className="max-w-2xl fade-up">
          <p className="text-paper/70 text-xs tracking-[0.4em] uppercase mb-5 font-medium">
            Designed by You
          </p>
          <h1 className="font-serif text-paper text-5xl lg:text-7xl xl:text-8xl leading-[0.95] mb-6">
            Defined by<br />Stars
          </h1>
          <p className="text-paper/80 text-lg lg:text-xl font-light max-w-md mb-9 leading-relaxed">
            Craft your personal celestial energy.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => navigate("/designer")}
              className="group px-7 py-4 bg-paper text-ink rounded-full text-xs font-semibold tracking-[0.2em] uppercase hover:bg-rose hover:text-paper transition-all duration-300 flex items-center gap-2"
            >
              Start Designing
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => navigate("/gallery")}
              className="px-7 py-4 border border-paper/40 text-paper rounded-full text-xs font-semibold tracking-[0.2em] uppercase hover:bg-paper/10 transition-colors duration-300"
            >
              View Gallery
            </button>
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {HERO_BANNERS.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`h-1 rounded-full transition-all duration-300 ${i === active ? "w-8 bg-paper" : "w-2 bg-paper/40"}`}
          />
        ))}
      </div>
    </section>
  );
}

function Features() {
  const items = [
    {
      icon: BookOpen,
      title: "Crystal Encyclopedia",
      desc: "Explore natural gemstones, their unique properties, chakra connections, zodiac influences, and care rituals.",
      short: "Discover gemstones & their unique powers.",
    },
    {
      icon: Gem,
      title: "Nature's Finest",
      desc: "Ethically sourced gemstones, hand-picked to showcase their inherent natural beauty and energy.",
      short: "Ethically sourced, naturally unique.",
    },
    {
      icon: Heart,
      title: "Handcrafted",
      desc: "Meticulously handcrafted with passion, creating timeless pieces that mass production cannot replicate.",
      short: "Handmade with heart & soul.",
    },
  ];
  return (
    <section className="py-20 lg:py-28 bg-paper">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
        <div className="text-center mb-14 lg:mb-20">
          <p className="text-ink/40 text-xs tracking-[0.4em] uppercase mb-4 font-medium">Crafted by You</p>
          <h2 className="font-serif text-ink text-4xl lg:text-6xl">Refined by Us</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {items.map((item, i) => (
            <div
              key={i}
              className="group text-center px-6 py-10 lg:py-14 rounded-2xl hover:bg-white transition-colors duration-500 border border-transparent hover:border-ink/5 hover:shadow-[0_20px_60px_-30px_rgba(0,0,0,0.15)]"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-ink/5 flex items-center justify-center group-hover:bg-rose/10 transition-colors duration-500">
                <item.icon className="w-7 h-7 text-ink group-hover:text-rose transition-colors duration-500" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-2xl text-ink mb-3">{item.title}</h3>
              <p className="text-rose text-sm leading-relaxed hidden md:block max-w-xs mx-auto">{item.desc}</p>
              <p className="text-rosetext-sm leading-relaxed md:hidden">{item.short}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Trust() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-ink/40 text-xs tracking-[0.4em] uppercase mb-4 font-medium">Trusted by ASTRIS customers</p>
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-ink text-5xl lg:text-6xl">60,000+</span>
              <span className="text-ink/50 text-sm tracking-wide">designs</span>
            </div>
            <p className="text-ink/50 text-sm">Helped customers complete 60,000+ designs</p>
          </div>
          <div className="mt-6 flex items-center justify-center gap-2 text-ink/60 text-sm">
            <Sparkles className="w-4 h-4 text-gold" />
            <span>10,000+ customers have completed a purchase</span>
          </div>
        </div>

        {/* Video marquee */}
        <div className="relative overflow-hidden mt-10 py-6">
          <div className="flex gap-4 animate-marquee w-max">
            {[...HERO_BANNERS, ...HERO_BANNERS].map((src, i) => (
              <div key={i} className="relative w-[280px] h-[160px] lg:w-[360px] lg:h-[200px] rounded-xl overflow-hidden shrink-0 group">
                <img src={src} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-ink/20 group-hover:bg-ink/10 transition-colors" />
                <div className="absolute bottom-3 left-3 text-paper text-xs tracking-wide font-medium">
                  {i % 2 === 0 ? "Design guide" : "Customer review"}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Inspiration({ navigate }: { navigate: (to: string) => void }) {
  const carousel = DESIGNS.slice(0, 8);
  const scroller = useRef<HTMLDivElement>(null);

  const scroll = (dir: number) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  return (
    <section className="py-20 lg:py-28 bg-paper">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
        <div className="flex items-end justify-between mb-10 lg:mb-14">
          <div>
            <p className="text-ink/40 text-xs tracking-[0.4em] uppercase mb-3 font-medium">Design Inspiration</p>
            <h2 className="font-serif text-ink text-4xl lg:text-5xl">Spark Your<br className="md:hidden" /> Imagination</h2>
            <p className="text-ink/50 text-sm mt-3 max-w-md">Curated designs to inspire your unique creation.</p>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <button onClick={() => scroll(-1)} className="w-11 h-11 rounded-full border border-ink/15 hover:bg-ink hover:text-paper transition-colors flex items-center justify-center">
              <ArrowRight className="w-4 h-4 rotate-180" />
            </button>
            <button onClick={() => scroll(1)} className="w-11 h-11 rounded-full border border-ink/15 hover:bg-ink hover:text-paper transition-colors flex items-center justify-center">
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={scroller}
          className="flex gap-5 overflow-x-auto no-scrollbar pb-4 -mx-4 px-4 snap-x"
        >
          {carousel.map((d) => (
            <Link
              key={d.id}
              to={`/product/${d.slug}`}
              className="group shrink-0 w-[260px] lg:w-[300px] snap-start"
            >
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-white mb-3">
                <img
                  src={d.images[0]}
                  alt={d.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 bg-rose text-paper text-[10px] font-semibold tracking-wider px-2.5 py-1 rounded-full">
                  -{d.discountRate}%
                </div>
              </div>
              <div className="px-1">
                <h3 className="font-serif text-lg text-ink mb-1 group-hover:text-rose transition-colors">{d.name}</h3>
                <div className="flex items-center gap-2">
                  <span className="text-ink font-semibold text-sm">${d.price.toFixed(2)}</span>
                  <span className="text-ink/40 text-xs line-through">${d.originalPrice.toFixed(2)}</span>
                </div>
                <p className="text-ink/40 text-xs mt-1">{d.viewCount.toLocaleString()} views</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <button
            onClick={() => navigate("/gallery")}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-ink hover:text-rose transition-colors group"
          >
            View All Designs
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <p className="text-ink/40 text-xs tracking-[0.4em] uppercase mb-4 font-medium">Reviews</p>
          <h2 className="font-serif text-ink text-4xl lg:text-5xl">Worn & Loved</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {REVIEWS.map((r, i) => (
            <div key={i} className="p-7 rounded-2xl border border-ink/8 hover:border-ink/15 hover:shadow-[0_20px_60px_-30px_rgba(0,0,0,0.2)] transition-all duration-500 bg-paper">
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    className={`w-4 h-4 ${j < r.rating ? "text-gold fill-gold" : "text-ink/15"}`}
                  />
                ))}
              </div>
              <h4 className="font-serif text-xl text-ink mb-2">{r.title}</h4>
              <p className="text-ink/60 text-sm leading-relaxed mb-5">{r.body}</p>
              <div className="flex items-center justify-between pt-4 border-t border-ink/8">
                <div>
                  <p className="text-ink text-sm font-medium">{r.name}</p>
                  <p className="text-ink/40 text-xs">{r.location}</p>
                </div>
                <span className="text-ink/40 text-xs italic">{r.design}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
