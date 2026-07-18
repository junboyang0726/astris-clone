import { useEffect, useMemo, useState } from "react";
import { BEAD_MATERIALS, BEAD_BY_CODE } from "../data";
import { Bead } from "../components/Bead";
import { RotateCcw, ShoppingBag, Search, X, Sparkles, Check, Save } from "lucide-react";
import { useLang } from "../LangContext";

const CATEGORIES = [
  { id: "all", labelKey: "allStones" as const },
  { id: "gemstone", labelKey: "naturalCrystal" as const },
  { id: "accent", labelKey: "zodiacStone" as const },
  { id: "metal", labelKey: "energyMetal" as const },
  { id: "pearl", labelKey: "pearl" as const },
];

const SIZES = [
  { id: "8mm", label: "8mm", value: 8 },
  { id: "10mm", label: "10mm", value: 10 },
  { id: "12mm", label: "12mm", value: 12 },
];

const WRIST_PRESETS = [
  { label: "S", mm: 150, display: "15cm" },
  { label: "M", mm: 170, display: "17cm" },
  { label: "L", mm: 190, display: "19cm" },
];

const PRESETS = [
  { name: "Moonlit Calm", beads: ["AaZ08","RQH08","AaZ08","RQH08","AaZ08","RQH08","AaZ08","v9CWs","AaZ08","RQH08","AaZ08","RQH08","AaZ08","RQH08","AaZ08","RQH08","AaZ08","RQH08","AaZ08","RQH08"] },
  { name: "Grounded", beads: ["bZm10","bZm10","bZm10","bZm10","bZm10","bZm10","FkC10","ga310","bZm10","bZm10","bZm10","bZm10","bZm10","bZm10","ga310","FkC10"] },
  { name: "Abundance", beads: ["IdO10","1tC10","SDk10","IdO10","DnE10","V4P12","DnE10","IdO10","SDk10","1tC10","IdO10","1tC10","jL310","DnE10","N8iQV","DnE10","jL310","1tC10"] },
];

const BASE_PRICE = 8.0;

export function Designer({ navigate }: { navigate: (to: string) => void }) {
  const { t } = useLang();
  const [beads, setBeads] = useState<string[]>(PRESETS[0].beads.slice());
  const [activeBead, setActiveBead] = useState<string>(PRESETS[0].beads[0]);
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [wristSize, setWristSize] = useState(155);
  const [beadSize, setBeadSize] = useState(10);
  const [loading, setLoading] = useState(true);
  const [showCart, setShowCart] = useState(false);
  const [designName, setDesignName] = useState("");
  const [priceFlash, setPriceFlash] = useState(false);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [history, setHistory] = useState<string[][]>([]);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1600);
    return () => clearTimeout(t);
  }, []);

  const totalPrice = useMemo(
    () => BASE_PRICE + beads.reduce((sum, code) => sum + (BEAD_BY_CODE[code]?.price ?? 0), 0),
    [beads],
  );
  const finalPrice = +(totalPrice * 0.75).toFixed(2);
  const originalPrice = +totalPrice.toFixed(2);

  useEffect(() => {
    setPriceFlash(true);
    const t2 = setTimeout(() => setPriceFlash(false), 350);
    return () => clearTimeout(t2);
  }, [finalPrice]);

  const filtered = useMemo(
    () =>
      BEAD_MATERIALS.filter((m) => {
        if (category !== "all" && m.category !== category) return false;
        if (search && !m.name.toLowerCase().includes(search.toLowerCase())) return false;
        return true;
      }),
    [category, search],
  );

  const recommendedCount = Math.max(6, Math.round((wristSize * Math.PI) / (beadSize + 1)));

  const addBead = (code: string) => {
    setHistory((h) => [...h, [...beads]]);
    setBeads((b) => [...b, code]);
    setActiveBead(code);
  };

  const removeBead = (index: number) => {
    setHistory((h) => [...h, [...beads]]);
    setBeads((b) => b.filter((_, i) => i !== index));
  };

  const undo = () => {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setBeads(prev);
  };

  const handleDragStart = (index: number) => setDragIndex(index);
  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    setDragOverIndex(index);
  };
  const handleDrop = (index: number) => {
    if (dragIndex === null || dragIndex === index) {
      setDragIndex(null);
      setDragOverIndex(null);
      return;
    }
    setHistory((h) => [...h, [...beads]]);
    setBeads((prev) => {
      const next = [...prev];
      const [removed] = next.splice(dragIndex, 1);
      next.splice(index, 0, removed);
      return next;
    });
    setDragIndex(null);
    setDragOverIndex(null);
  };
  const handleDragEnd = () => {
    setDragIndex(null);
    setDragOverIndex(null);
  };

  const clearAll = () => {
    setHistory((h) => [...h, [...beads]]);
    setBeads([]);
  };
  const applyPreset = (p: (typeof PRESETS)[number]) => {
    setHistory((h) => [...h, [...beads]]);
    setBeads(p.beads.slice());
    setActiveBead(p.beads[0]);
  };

  const handleAddToCart = () => {
    import("../store").then(({ addToCart }) => {
      addToCart({
        name: designName || "Untitled Design",
        beads: [...beads],
        beadCount: beads.length,
        price: finalPrice,
      });
      setShowCart(true);
    });
  };

  const handleSaveDesign = () => {
    import("../store").then(({ saveDesign }) => {
      saveDesign({
        name: designName || "Untitled Design",
        beads: [...beads],
        beadCount: beads.length,
        wristSize,
        beadSize,
      });
      alert("Design saved! View it in My Designs.");
    });
  };

  useEffect(() => {
    if (loading) return;
    setBeads((prev) => {
      if (prev.length === 0) return prev;
      if (prev.length < recommendedCount) {
        const fill = [...prev];
        while (fill.length < recommendedCount) {
          fill.push(prev[fill.length % prev.length]);
        }
        return fill.slice(0, recommendedCount);
      }
      if (prev.length > recommendedCount) return prev.slice(0, recommendedCount);
      return prev;
    });
  }, [recommendedCount, loading]);

  if (loading) return <LoadingScreen t={t} />;

  return (
    <div className="bg-paper min-h-screen">
      <div className="sticky top-16 lg:top-20 z-30 bg-paper/90 backdrop-blur-md border-b border-ink/8">
        <div className="px-4 lg:px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h1 className="font-serif text-xl lg:text-2xl text-ink">{t.designer.title}</h1>
            <span className="hidden md:inline text-ink/40 text-xs tracking-wide">{t.designer.subtitle}</span>
          </div>
          <div className="flex items-center gap-2 lg:gap-3">
            <button onClick={undo} className="flex items-center gap-1.5 px-3 py-2 text-xs text-ink/60 hover:text-ink transition-colors">
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Undo</span>
            </button>
            <button onClick={clearAll} className="flex items-center gap-1.5 px-3 py-2 text-xs text-ink/60 hover:text-ink transition-colors">
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.designer.clear}</span>
            </button>
            <div className="flex items-baseline gap-2">
              <span className={`font-serif text-lg lg:text-xl text-ink transition-all duration-300 ${priceFlash ? "scale-125 text-rose" : ""}`}>
                ${finalPrice.toFixed(2)}
              </span>
              <span className="text-ink/40 text-xs line-through">${originalPrice.toFixed(2)}</span>
            </div>
            <button
              onClick={handleAddToCart}
              className="flex items-center gap-2 px-4 lg:px-5 py-2.5 bg-rose text-paper rounded-full text-xs font-semibold tracking-[0.15em] uppercase hover:bg-rose/90 transition-all shadow-md hover:shadow-lg active:scale-95"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.designer.addToCart}</span>
              <span className="sm:hidden">Cart</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr_320px] min-h-[calc(100vh-9rem)]">
        <aside className="border-r border-ink/8 bg-white lg:h-[calc(100vh-9rem)] lg:sticky lg:top-32 lg:overflow-y-auto">
          <div className="p-5">
            <h2 className="font-serif text-lg text-ink mb-1">{t.designer.stoneLibrary}</h2>
            <p className="text-ink/40 text-xs mb-4">{t.designer.stoneLibraryDesc}</p>
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-ink/40" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={t.designer.searchPlaceholder} className="w-full pl-9 pr-3 py-2 text-sm bg-paper rounded-lg border border-ink/8 focus:border-rose/50 focus:outline-none" />
            </div>
            <div className="flex flex-wrap gap-1.5 mb-5">
              {CATEGORIES.map((c) => (
                <button key={c.id} onClick={() => setCategory(c.id)} className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition-all ${category === c.id ? "bg-ink text-paper shadow-sm" : "text-ink/60 hover:bg-ink/5 bg-paper"}`}>
                  {t.designer[c.labelKey]}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-x-2 gap-y-4">
              {filtered.map((mat) => (
                <button key={mat.code} onClick={() => addBead(mat.code)} className="group flex flex-col items-center gap-1.5">
                  <div className={`relative rounded-full p-1 transition-all duration-200 ${activeBead === mat.code ? "ring-2 ring-rose ring-offset-2 ring-offset-white scale-105" : "ring-0 group-hover:scale-110"}`}>
                    <Bead code={mat.code} size={48} />
                    {activeBead === mat.code && <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-rose text-paper flex items-center justify-center shadow-sm"><Check className="w-2.5 h-2.5" /></span>}
                  </div>
                  <span className="text-[10px] text-ink/70 text-center leading-tight font-medium">{mat.name}</span>
                  <span className="text-[9px] text-ink/40">${mat.price.toFixed(2)}</span>
                </button>
              ))}
            </div>
          </div>
        </aside>

        <section className="bg-paper flex flex-col">
          <div className="flex-1 flex flex-col items-center justify-center p-6 lg:p-10 min-h-[420px] relative overflow-hidden">
            <div className="absolute top-5 left-5 flex gap-2">
              <span className="text-[10px] tracking-[0.2em] uppercase text-ink/40 bg-white/80 backdrop-blur-sm px-2.5 py-1 rounded-full shadow-sm">{beads.length} {t.designer.beads}</span>
              <span className="text-[10px] tracking-[0.2em] uppercase text-ink/40 bg-white/80 backdrop-blur-sm px-2.5 py-1 rounded-full shadow-sm">{beadSize}mm</span>
            </div>
            <div className="absolute top-5 right-5">
              <span className="text-[10px] tracking-[0.2em] uppercase text-ink/40 bg-white/80 backdrop-blur-sm px-2.5 py-1 rounded-full shadow-sm">{(wristSize / 10).toFixed(1)}cm</span>
            </div>
            {beads.length === 0 ? (
              <div className="flex flex-col items-center gap-4 py-10">
                <div className="w-56 h-56 rounded-full border-2 border-dashed border-ink/15 flex items-center justify-center"><Sparkles className="w-10 h-10 text-ink/15" strokeWidth={1.2} /></div>
                <p className="text-ink/40 text-sm">{t.designer.emptyBracelet}</p>
              </div>
            ) : (
              <CircularBracelet beads={beads} beadSize={beadSize} onRemove={removeBead} dragIndex={dragIndex} dragOverIndex={dragOverIndex} onDragStart={handleDragStart} onDragOver={handleDragOver} onDrop={handleDrop} onDragEnd={handleDragEnd} />
            )}
            <p className="text-center text-ink/40 text-xs mt-6 max-w-xs">
              {beads.length === 0 ? t.designer.pickStones : `${t.designer.dragHint} · ${recommendedCount} beads recommended`}
            </p>
          </div>
          <div className="bg-white border-t border-ink/8 px-6 py-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs tracking-[0.3em] uppercase text-ink/40 font-medium">{t.designer.wristSize}</h3>
              <div className="flex items-center gap-2">
                {WRIST_PRESETS.map((p) => (
                  <button key={p.label} onClick={() => setWristSize(p.mm)} className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${wristSize === p.mm ? "bg-ink text-paper shadow-sm" : "text-ink/60 hover:bg-ink/5"}`}>{p.label} · {p.display}</button>
                ))}
              </div>
            </div>
            <input type="range" min={130} max={200} step={5} value={wristSize} onChange={(e) => setWristSize(+e.target.value)} className="w-full accent-rose" />
          </div>
          <div className="bg-white border-t border-ink/8 px-6 py-5 flex flex-col lg:flex-row gap-5 items-start lg:items-center justify-between">
            <div>
              <h3 className="text-xs tracking-[0.3em] uppercase text-ink/40 font-medium mb-2">{t.designer.beadSize}</h3>
              <div className="flex gap-2">
                {SIZES.map((s) => (
                  <button key={s.id} onClick={() => setBeadSize(s.value)} className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${beadSize === s.value ? "bg-ink text-paper shadow-sm" : "bg-paper text-ink/60 hover:bg-ink/5"}`}>{s.label}</button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xs tracking-[0.3em] uppercase text-ink/40 font-medium mb-2">{t.designer.quickStarts}</h3>
              <div className="flex flex-wrap gap-2">
                {PRESETS.map((p) => (
                  <button key={p.name} onClick={() => applyPreset(p)} className="flex items-center gap-2 px-3 py-2 rounded-lg border border-ink/10 hover:border-rose/30 hover:bg-rose/5 transition-all group">
                    <span className="flex gap-0.5">{p.beads.slice(0, 5).map((c, i) => (<Bead key={i} code={c} size={12} />))}</span>
                    <span className="text-xs text-ink/70 font-medium">{p.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <aside className="border-l border-ink/8 bg-white lg:h-[calc(100vh-9rem)] lg:sticky lg:top-32 lg:overflow-y-auto">
          <div className="p-5 flex flex-col gap-5">
            <div>
              <h2 className="font-serif text-lg text-ink mb-1">{t.designer.yourDesign}</h2>
              <p className="text-ink/40 text-xs">{t.designer.yourDesignDesc}</p>
            </div>
            <div>
              <label className="text-[11px] tracking-[0.2em] uppercase text-ink/40 font-medium block mb-2">{t.designer.nameYourBracelet}</label>
              <input value={designName} onChange={(e) => setDesignName(e.target.value)} placeholder={t.designer.namePlaceholder} className="w-full px-4 py-3 text-sm bg-paper rounded-xl border border-ink/8 focus:border-rose focus:outline-none transition-colors" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-[11px] tracking-[0.2em] uppercase text-ink/40 font-medium">{t.designer.stonesInStrand}</h3>
                <span className="text-xs text-ink/40">{beads.length} beads</span>
              </div>
              <div className="space-y-1 max-h-[240px] overflow-y-auto pr-1">
                {beads.length === 0 && <p className="text-ink/30 text-sm py-4 text-center">{t.designer.empty}</p>}
                {Array.from(new Set(beads)).map((code) => {
                  const m = BEAD_BY_CODE[code];
                  const count = beads.filter((b) => b === code).length;
                  const lineTotal = (m?.price ?? 0) * count;
                  return (
                    <div key={code} className="flex items-center justify-between py-2 px-2 rounded-xl hover:bg-paper transition-colors">
                      <span className="flex items-center gap-2.5"><Bead code={code} size={24} /><span className="text-sm text-ink/80 font-medium">{m?.name}</span></span>
                      <span className="flex items-center gap-2 text-xs"><span className="text-ink/40">×{count}</span><span className="text-ink font-semibold w-14 text-right">${lineTotal.toFixed(2)}</span></span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="border-t border-ink/8 pt-4 space-y-2">
              <PriceRow label={t.designer.baseCrafting} value={`$${BASE_PRICE.toFixed(2)}`} />
              <PriceRow label={t.designer.stones} value={`$${(totalPrice - BASE_PRICE).toFixed(2)}`} />
              <PriceRow label={t.designer.campaignDiscount} value="−25%" accent />
              <div className="flex items-baseline justify-between pt-2 border-t border-ink/8">
                <span className="text-sm text-ink/60">{t.designer.total}</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-ink/40 text-xs line-through">${originalPrice.toFixed(2)}</span>
                  <span className={`font-serif text-2xl text-ink transition-all duration-300 ${priceFlash ? "scale-125 text-rose" : ""}`}>${finalPrice.toFixed(2)}</span>
                </div>
              </div>
            </div>
            <div className="space-y-2.5">
              <button onClick={handleAddToCart} className="w-full flex items-center justify-center gap-2 py-3.5 bg-rose text-paper rounded-full text-xs font-semibold tracking-[0.2em] uppercase hover:bg-rose/90 transition-all shadow-md hover:shadow-lg active:scale-95">
                <ShoppingBag className="w-4 h-4" />{t.designer.addToCart}
              </button>
              <button onClick={handleSaveDesign} className="w-full flex items-center justify-center gap-2 py-3.5 border border-ink/15 text-ink rounded-full text-xs font-semibold tracking-[0.2em] uppercase hover:bg-ink/5 transition-colors">
                <Save className="w-4 h-4" />{t.designer.saveDesign}
              </button>
            </div>
            <p className="text-ink/40 text-[11px] leading-relaxed text-center pt-2">{t.designer.handcraftedNote}</p>
          </div>
        </aside>
      </div>
      {showCart && <CartModal t={t} price={finalPrice} name={designName} beadCount={beads.length} onClose={() => setShowCart(false)} navigate={navigate} />}
    </div>
  );
}

function CircularBracelet({ beads, beadSize, onRemove, dragIndex, dragOverIndex, onDragStart, onDragOver, onDrop, onDragEnd }: any) {
  const n = beads.length;
  const displaySize = beadSize * 3.2;
  const radius = Math.max(100, n * (displaySize + 4) / (2 * Math.PI));
  const center = radius + displaySize;
  const totalSize = center * 2;
  return (
    <div className="relative" style={{ width: totalSize, height: totalSize }}>
      <svg className="absolute inset-0 pointer-events-none" width={totalSize} height={totalSize}><circle cx={center} cy={center} r={radius} fill="none" stroke="#1D1D1F" strokeOpacity="0.08" strokeWidth="1.5" strokeDasharray="6 4" /></svg>
      {beads.map((code: string, i: number) => {
        const angle = (i / n) * 2 * Math.PI - Math.PI / 2;
        const x = center + radius * Math.cos(angle) - displaySize / 2;
        const y = center + radius * Math.sin(angle) - displaySize / 2;
        return (
          <div key={i} className={`absolute group ${dragIndex === i ? "opacity-30" : ""} ${dragOverIndex === i && dragIndex !== i ? "scale-110" : ""}`} style={{ left: x, top: y, transition: "opacity 0.15s, transform 0.15s", cursor: "grab" }} draggable onDragStart={() => onDragStart(i)} onDragOver={(e) => onDragOver(e, i)} onDrop={() => onDrop(i)} onDragEnd={onDragEnd}>
            <div className="relative">
              <Bead code={code} size={displaySize} />
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose text-paper flex items-center justify-center opacity-0 group-hover:opacity-100 shadow-md transition-opacity cursor-pointer z-10" onClick={(e) => { e.stopPropagation(); onRemove(i); }}><X className="w-2.5 h-2.5" /></span>
            </div>
          </div>
        );
      })}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none"><p className="text-ink/50 text-xs">{n} beads</p><p className="text-ink/30 text-[10px] mt-0.5">drag to reorder</p></div>
    </div>
  );
}

function PriceRow({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return <div className="flex items-center justify-between"><span className="text-sm text-ink/60">{label}</span><span className={`text-sm font-medium ${accent ? "text-rose" : "text-ink"}`}>{value}</span></div>;
}

function CartModal({ t, price, name, beadCount, onClose, navigate }: any) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-ink/40 backdrop-blur-sm">
      <div className="bg-paper rounded-2xl max-w-md w-full p-8 relative shadow-xl">
        <button onClick={onClose} className="absolute top-4 right-4 w-9 h-9 rounded-full hover:bg-ink/5 flex items-center justify-center transition-colors"><X className="w-4 h-4 text-ink" /></button>
        <div className="w-14 h-14 rounded-full bg-rose/10 flex items-center justify-center mx-auto mb-5"><ShoppingBag className="w-6 h-6 text-rose" /></div>
        <h3 className="font-serif text-2xl text-ink text-center mb-2">{t.designer.addedToCart}</h3>
        <p className="text-ink/60 text-sm text-center mb-6">{name ? `"${name}" — ` : ""}{beadCount} beads · ${price.toFixed(2)}</p>
        <div className="flex flex-col gap-2">
          <button onClick={() => { onClose(); navigate("/"); }} className="w-full py-3.5 bg-rose text-paper rounded-full text-xs font-semibold tracking-[0.2em] uppercase hover:bg-rose/90 transition-all shadow-md">{t.designer.continueShopping}</button>
          <button onClick={() => { onClose(); navigate("/gallery"); }} className="w-full py-3.5 border border-ink/15 text-ink rounded-full text-xs font-semibold tracking-[0.2em] uppercase hover:bg-ink/5 transition-colors">{t.designer.browseMoreDesigns}</button>
        </div>
      </div>
    </div>
  );
}

function LoadingScreen({ t }: any) {
  const [pct, setPct] = useState(0);
  useEffect(() => { const i = setInterval(() => setPct((p) => Math.min(100, p + Math.random() * 14)), 130); return () => clearInterval(i); }, []);
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center bg-paper">
      <div className="animate-float mb-8"><Sparkles className="w-12 h-12 text-rose" strokeWidth={1.2} /></div>
      <h2 className="font-serif text-2xl text-ink mb-2">Designer</h2>
      <p className="text-ink/50 text-sm mb-6">{t.designer.preparingStudio} · {Math.floor(pct)}%</p>
      <div className="w-56 h-1 bg-ink/10 rounded-full overflow-hidden"><div className="h-full bg-rose transition-all duration-200" style={{ width: `${pct}%` }} /></div>
      <p className="text-ink/30 text-xs mt-4">{t.designer.initializing}</p>
    </div>
  );
}