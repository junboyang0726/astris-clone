import { useState } from "react";
import { BEAD_MATERIALS } from "../data";

const CATEGORIES = [
  { key: "all", label: "All" },
  { key: "gemstone", label: "Gemstones" },
  { key: "metal", label: "Metals" },
  { key: "pearl", label: "Pearls" },
  { key: "accent", label: "Accents" },
];

export default function GemLibrary() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredBeads =
    activeCategory === "all"
      ? BEAD_MATERIALS
      : BEAD_MATERIALS.filter((b) => b.category === activeCategory);

  return (
    <div className="max-w-[1200px] mx-auto px-4 lg:px-8 py-16">
      <div className="text-center mb-14">
        <h1 className="font-serif text-4xl lg:text-5xl text-ink mb-4">
          Gem Library
        </h1>
        <p className="text-ink/60 text-sm tracking-[0.1em] uppercase">
          Explore our complete collection of natural stones
        </p>
      </div>

      <div className="flex justify-center gap-3 mb-12 flex-wrap">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key)}
            className={`px-5 py-2 rounded-full text-xs font-medium tracking-[0.1em] uppercase transition-all ${
              activeCategory === cat.key
                ? "bg-ink text-paper"
                : "bg-ink/5 text-ink/60 hover:bg-ink/10"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {filteredBeads.map((bead) => (
          <div
            key={bead.code}
            className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow border border-ink/5 flex flex-col items-center text-center group"
          >
            {/* Bead Image */}
            <div className="w-16 h-16 rounded-full mb-4 overflow-hidden shadow-md group-hover:scale-110 transition-transform">
              {bead.image ? (
                <img
                  src={bead.image}
                  alt={bead.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div
                  className="w-full h-full"
                  style={{
                    background: `radial-gradient(circle at 35% 35%, ${bead.gradient[0]}, ${bead.gradient[1]})`,
                    boxShadow: `inset -3px -3px 6px rgba(0,0,0,0.2)`,
                  }}
                />
              )}
            </div>

            <p className="text-ink font-medium text-xs mb-1 leading-tight">
              {bead.name}
            </p>

            <p className="text-ink/40 text-[10px] uppercase tracking-[0.1em] mb-2">
              {bead.category}
            </p>

            <p className="text-ink/70 text-xs font-medium">
              ${bead.price.toFixed(2)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}