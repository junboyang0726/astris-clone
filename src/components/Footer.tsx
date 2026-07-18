import { Link } from "../router";

const SHOP = ["Design Gallery", "New Arrivals", "Best Sellers", "Gift Ready"];
const ABOUT = ["Our Story", "Design Philosophy", "Materials", "Jewelry Care"];
const CARE = ["Contact Us", "Shipping & Returns", "Size Guide", "FAQ"];

export function Footer({ navigate }: { navigate: (to: string) => void }) {
  return (
    <footer className="bg-ink text-paper">
      {/* CTA strip */}
      <div className="border-b border-paper/10">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-16 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-serif text-2xl lg:text-3xl">Design your own celestial energy.</p>
            <p className="text-paper/60 text-sm mt-2 tracking-wide">Every piece handcrafted, every stone intentional.</p>
          </div>
          <button
            onClick={() => navigate("/designer")}
            className="px-7 py-3.5 bg-paper text-ink rounded-full text-xs font-semibold tracking-[0.2em] uppercase hover:bg-rose hover:text-paper transition-colors duration-300"
          >
            Start Designing
          </button>
        </div>
      </div>

      {/* Links */}
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 lg:py-16 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
        <div>
          <Link to="/" className="group inline-block mb-4">
            <h1 className="font-sans font-bold text-paper uppercase tracking-[0.4em] text-2xl leading-tight transition-transform group-hover:scale-105">
              ASTRIS
            </h1>
            <div className="text-center mt-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-[10px] font-medium tracking-[0.3em] uppercase text-paper/60">Design Lab</span>
            </div>
          </Link>
          <p className="text-paper/50 text-xs leading-relaxed mt-4 max-w-[200px]">
            Handcrafted crystal bracelets, designed by you and defined by the stars.
          </p>
        </div>

        <FooterCol title="SHOP" items={SHOP} />
        <FooterCol title="ABOUT" items={ABOUT} />
        <FooterCol title="CUSTOMER CARE" items={CARE} />
      </div>

      {/* Bottom */}
      <div className="border-t border-paper/10">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 flex flex-col lg:flex-row items-center justify-between gap-3">
          <p className="text-paper/40 text-xs">© 2024 ASTRIS. All rights reserved.</p>
          <div className="flex gap-5 text-paper/40 text-xs">
            <a href="#/" className="hover:text-paper transition-colors">Privacy Policy</a>
            <a href="#/" className="hover:text-paper transition-colors">Terms of Service</a>
            <a href="#/" className="hover:text-paper transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="text-[11px] font-semibold tracking-[0.3em] uppercase text-paper/40 mb-4">{title}</h4>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li key={item}>
            <a href="#/gallery" className="text-paper/80 hover:text-paper text-sm transition-colors">
              {item}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
