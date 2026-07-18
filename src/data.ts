// ASTRIS design data — extracted from myastris.com
// Bead material palette maps short codes (from designCode) to gemstone info

export type BeadMaterial = {
  code: string;
  name: string;
  color: string;
  gradient: [string, string];
  price: number;
  category: "gemstone" | "accent" | "pearl" | "metal";
  chakra?: string;
  image?: string;
};

export const BEAD_MATERIALS: BeadMaterial[] = [
  { code: "bZm10", name: "Black Obsidian", color: "#1a1a1a", gradient: ["#2a2a2a", "#0a0a0a"], price: 1.2, category: "gemstone", chakra: "Root", image: "https://i.postimg.cc/Mn4T6smW/imgi-79-b-Zm-1.png" },
  { code: "FkC10", name: "Clear Quartz", color: "#eef2f7", gradient: ["#ffffff", "#d8e0ea"], price: 1.1, category: "gemstone", chakra: "Crown", image: "https://i.postimg.cc/G9JHFxdK/imgi-43-Fk-C-1.png" },
  { code: "ga310", name: "Black Rutilated Quartz", color: "#3a3a3a", gradient: ["#4a4a4a", "#1a1a1a"], price: 1.8, category: "gemstone", image: "https://i.postimg.cc/KRG4J3YX/imgi-52-b-H0-1.png" },
  { code: "PRw3m", name: "Red Agate", color: "#b03a2e", gradient: ["#d04a3a", "#7a2818"], price: 1.4, category: "gemstone", chakra: "Root", image: "https://i.postimg.cc/sQ5RRmw0/imgi-17-PRw3m-1.png" },
  { code: "fdb12", name: "Garden Quartz", color: "#5a7a4a", gradient: ["#7a9a5a", "#3a5a2a"], price: 2.2, category: "gemstone", chakra: "Heart", image: "https://i.postimg.cc/vc0Tj81c/imgi-61-fdb-1.png" },
  { code: "TFM10", name: "Green Agate", color: "#3a6a4a", gradient: ["#4a8a5a", "#2a4a2a"], price: 1.4, category: "gemstone", chakra: "Heart", image: "https://i.postimg.cc/Yhd0V24r/imgi-59-TFM-1.png" },
  { code: "pNk10", name: "Zircon", color: "#f4d4a0", gradient: ["#ffe8b8", "#d4b070"], price: 2.5, category: "accent", image: "https://i.postimg.cc/5HYVsbv2/imgi-4-f-UD-tn.png" },
  { code: "fdb08", name: "Phantom Quartz", color: "#6a8a5a", gradient: ["#8aaa6a", "#4a6a3a"], price: 2.0, category: "gemstone", image: "https://i.postimg.cc/jLxCZnS4/imgi-47-f-UD-1.png" },
  { code: "v9CWs", name: "Silver Spacer", color: "#c0c0c8", gradient: ["#e0e0e8", "#909098"], price: 0.8, category: "metal", image: "https://i.postimg.cc/Sj7J6fks/imgi-39-v9CWs-1.png" },
  { code: "IdO10", name: "Tiger Eye", color: "#b8860b", gradient: ["#d4a020", "#8a6400"], price: 1.5, category: "gemstone", chakra: "Sacral", image: "https://i.postimg.cc/75bhyv7Q/imgi-71-Id-O-1.png" },
  { code: "1tC10", name: "Pyrite", color: "#c9a227", gradient: ["#e8c040", "#9a7810"], price: 1.8, category: "metal", image: "https://i.postimg.cc/XXcpfk48/imgi-44-1t-C-1.png" },
  { code: "SDk10", name: "Hematite", color: "#4a4a52", gradient: ["#6a6a72", "#2a2a32"], price: 1.0, category: "metal", image: "https://i.postimg.cc/0zrjqgmf/imgi-70-k-XI-1.png" },
  { code: "DnE10", name: "Citrine", color: "#e8b830", gradient: ["#f8d048", "#c89018"], price: 1.6, category: "gemstone", chakra: "Solar Plexus", image: "https://i.postimg.cc/tsfTqrNH/imgi-78-Dn-E-1.png" },
  { code: "V4P12", name: "Gold Spacer", color: "#d4af37", gradient: ["#f0c850", "#a88820"], price: 1.2, category: "metal", image: "https://i.postimg.cc/JsgnrTcF/imgi-75-V4P-1.png" },
  { code: "jL310", name: "Lava Stone", color: "#2a2a2a", gradient: ["#3a3a3a", "#1a1a1a"], price: 0.9, category: "gemstone", image: "https://i.postimg.cc/G49t10Yx/imgi-69-j-L3-1.png" },
  { code: "N8iQV", name: "Gold Charm", color: "#d4af37", gradient: ["#f0d060", "#a88010"], price: 3.5, category: "metal", image: "https://i.postimg.cc/cgfNNhXw/imgi-15-N8i-QV-1.png" },
  { code: "AaZ08", name: "Moonstone", color: "#e8e4f0", gradient: ["#ffffff", "#c8c4e0"], price: 2.0, category: "gemstone", chakra: "Third Eye", image: "https://i.postimg.cc/QFVCrL5p/imgi-67-Aa-Z-1.png" },
  { code: "RQH08", name: "Aquamarine", color: "#7ec8e3", gradient: ["#a0e0f0", "#4a98b8"], price: 2.2, category: "gemstone", chakra: "Throat", image: "https://i.postimg.cc/Yjfh6zMd/imgi-46-RQH-1.png" },
  { code: "fUD08", name: "Sea Sediment Jasper", color: "#5a9a8a", gradient: ["#7aba9a", "#3a7a6a"], price: 1.3, category: "gemstone", image: "https://i.postimg.cc/Czhdmnx7/imgi-48-8k-D-1.png" },
  { code: "Larimar", name: "Larimar", color: "#a0d8e8", gradient: ["#c8ecf4", "#6ab0c8"], price: 2.8, category: "gemstone", chakra: "Throat", image: "https://i.postimg.cc/8fHQ758y/imgi-32-asm13-1.png" },
  { code: "Pearl", name: "Freshwater Pearl", color: "#f8f4ec", gradient: ["#ffffff", "#e8e0d0"], price: 2.5, category: "pearl", image: "https://i.postimg.cc/nsyt5gYc/imgi-6-SDOSc-1.png" },
];

export const BEAD_BY_CODE: Record<string, BeadMaterial> = Object.fromEntries(
  BEAD_MATERIALS.map((b) => [b.code, b]),
);

export type DesignFeature = { title: string; content: string };

export type Design = {
  id: string;
  slug: string;
  name: string;
  story: string;
  concept: string;
  features: DesignFeature[];
  images: string[];
  imageAlt: string;
  beads: string[];
  price: number;
  originalPrice: number;
  discountRate: number;
  beadCount: number;
  wristSize: number;
  viewCount: number;
  cloneCount: number;
  author: string;
  date: string;
};

export const DESIGNS: Design[] = [
  {
    id: "midnight-sentinel",
    slug: "midnight-sentinel",
    name: "The Midnight Sentinel",
    story: "Stand your ground. The Midnight Sentinel is designed for the modern warrior who needs protection, grounding, and clarity.",
    concept: "Ground your energy and protect your peace.",
    features: [
      { title: "The Ultimate Shield (Black Obsidian)", content: "Crafted from Black Obsidian, a volcanic glass revered for its ability to absorb negative energy." },
      { title: "Break Through Barriers (Black Rutilated Quartz)", content: "Rare and powerful, these stones clear energetic blockages and enhance determination." },
      { title: "Clarity in Chaos (Clear Quartz)", content: "Two pristine Clear Quartz beads amplify protective properties while bringing mental clarity." },
    ],
    images: ["https://assets.myastris.com/designs/ebae9dcf-070c-4606-9a87-3b804118598c.png"],
    imageAlt: "The Midnight Sentinel bracelet",
    beads: ["bZm10","bZm10","bZm10","bZm10","bZm10","bZm10","FkC10","ga310","bZm10","bZm10","bZm10","bZm10","bZm10","bZm10","ga310","FkC10"],
    price: 30.37, originalPrice: 40.50, discountRate: 25, beadCount: 16, wristSize: 158, viewCount: 6366, cloneCount: 14, author: "Astris", date: "Mar 3",
  },
  {
    id: "crimson-eden",
    slug: "crimson-eden",
    name: "The Crimson Eden",
    story: "A bold statement of vitality and manifestation, The Crimson Eden captures the untamed beauty of a secret garden.",
    concept: "Ignite your passion and manifest your vision.",
    features: [
      { title: "Ignite Your Passion (Red Agate)", content: "Vibrant Red Agate beads activate the Root Chakra, grounding your energy while fueling courage." },
      { title: "Manifest Your Vision (Garden Quartz)", content: "Rare Phantom crystals are powerful tools for visualization and manifestation." },
      { title: "Balance & Harmony", content: "Accented with Green Agate and Zircon spacers for perfect balance." },
    ],
    images: ["https://assets.myastris.com/designs/2eddf733-df27-439d-b5f7-2bce74eeb3c6.png"],
    imageAlt: "The Crimson Eden bracelet",
    beads: ["PRw3m","fdb12","PRw3m","TFM10","TFM10","TFM10","pNk10","TFM10","TFM10","fdb08","pNk10","v9CWs","pNk10","fdb08","TFM10","TFM10","pNk10","TFM10","TFM10","TFM10"],
    price: 37.12, originalPrice: 49.50, discountRate: 25, beadCount: 20, wristSize: 150, viewCount: 8898, cloneCount: 63, author: "Astris", date: "Mar 2",
  },
  {
    id: "aura-of-affluence",
    slug: "aura-of-affluence",
    name: "Aura of Affluence",
    story: "A magnet for abundance. Aura of Affluence weaves together Pyrite, Tiger Eye, and Citrine.",
    concept: "Wear abundance on your wrist.",
    features: [
      { title: "Confidence in Motion (Tiger Eye)", content: "Tiger Eye is a stone of courage and integrity." },
      { title: "Magnet for Wealth (Pyrite)", content: "Pyrite is a true stone of manifestation." },
      { title: "Radiate Abundance (Citrine)", content: "Citrine carries the energy of the sun." },
    ],
    images: ["https://assets.myastris.com/designs/141ca032-0cb0-4cd4-8dd0-307a0f0ab1f5.png"],
    imageAlt: "Aura of Affluence bracelet",
    beads: ["IdO10","1tC10","SDk10","IdO10","DnE10","V4P12","DnE10","IdO10","SDk10","1tC10","IdO10","1tC10","jL310","DnE10","N8iQV","DnE10","jL310","1tC10"],
    price: 27.60, originalPrice: 36.80, discountRate: 25, beadCount: 18, wristSize: 143, viewCount: 6969, cloneCount: 59, author: "Astris", date: "Mar 3",
  },
  {
    id: "ethereal-serenity",
    slug: "ethereal-serenity",
    name: "Ethereal Serenity",
    story: "A breath of calm for the modern soul. Ethereal Serenity pairs Moonstone with Aquamarine.",
    concept: "Carry serenity with you.",
    features: [
      { title: "Inner Light (Moonstone)", content: "Moonstone is the stone of new beginnings." },
      { title: "Speak Your Truth (Aquamarine)", content: "Aquamarine washes away self-doubt." },
      { title: "Grounded Calm", content: "Sea Sediment Jasper anchors the airy palette." },
    ],
    images: ["https://assets.myastris.com/designs/38f4bd78-f342-4181-96ec-78c3d34ae1ec.png"],
    imageAlt: "Ethereal Serenity bracelet",
    beads: ["AaZ08","RQH08","AaZ08","RQH08","fUD08","fUD08","AaZ08","RQH08","AaZ08","RQH08","AaZ08","RQH08","AaZ08","RQH08","AaZ08","fUD08","fUD08","RQH08","AaZ08","RQH08","AaZ08","RQH08"],
    price: 29.10, originalPrice: 38.80, discountRate: 25, beadCount: 22, wristSize: 151, viewCount: 10273, cloneCount: 110, author: "Astris", date: "Mar 3",
  },
  {
    id: "the-ice",
    slug: "the-ice",
    name: "The Ice",
    story: "Cool, clear, and uncompromising. The Ice is a minimalist study in clarity.",
    concept: "Clarity is its own kind of power.",
    features: [
      { title: "Crystal Clarity (Clear Quartz)", content: "Clear Quartz is the master healer and amplifier of energy." },
      { title: "Cool Composure", content: "The monochrome palette evokes stillness." },
    ],
    images: ["https://assets.myastris.com/designs/dbe2c5c6-4d87-479f-8141-9d0fd2638772.png"],
    imageAlt: "The Ice bracelet",
    beads: ["FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10"],
    price: 27.22, originalPrice: 36.30, discountRate: 25, beadCount: 24, wristSize: 141, viewCount: 6366, cloneCount: 231, author: "Astris", date: "Mar 7",
  },
  {
    id: "absolute-zero",
    slug: "absolute-zero",
    name: "Absolute Zero",
    story: "Absolute Zero takes the clarity of The Ice and deepens it.",
    concept: "For those who find their center in contrast.",
    features: [
      { title: "Frozen Core (Clear Quartz)", content: "A band of clear quartz forms the cool heart of this design." },
      { title: "Grounding Shadow", content: "Smoky quartz beads introduce a gentle darkness." },
    ],
    images: ["https://assets.myastris.com/designs/08f2bb5f-ee28-49d2-bd5e-66cb7aa78c3d.png"],
    imageAlt: "Absolute Zero bracelet",
    beads: ["FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","ga310","ga310","ga310","ga310","v9CWs","ga310","ga310","ga310","ga310","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10"],
    price: 29.70, originalPrice: 39.60, discountRate: 25, beadCount: 26, wristSize: 155, viewCount: 8876, cloneCount: 68, author: "Astris", date: "Mar 3",
  },
  {
    id: "the-sovereign",
    slug: "the-sovereign",
    name: "The Sovereign",
    story: "Regal and restrained, The Sovereign pairs Hematite with Tiger Eye and a gold charm.",
    concept: "Lead with composure.",
    features: [
      { title: "Quiet Authority (Hematite)", content: "Hematite grounds and protects." },
      { title: "Royal Warmth (Tiger Eye)", content: "Tiger Eye bands weave courage and integrity." },
    ],
    images: ["https://assets.myastris.com/designs/23193759-0596-4135-a82a-22b3b7c369bf.png"],
    imageAlt: "The Sovereign bracelet",
    beads: ["SDk10","SDk10","IdO10","SDk10","SDk10","IdO10","IdO10","N8iQV","IdO10","IdO10","SDk10","SDk10","IdO10","SDk10","SDk10","IdO10","IdO10","N8iQV","IdO10","IdO10","SDk10","SDk10","IdO10","SDk10","SDk10","IdO10","IdO10","N8iQV"],
    price: 25.20, originalPrice: 33.60, discountRate: 25, beadCount: 28, wristSize: 142, viewCount: 2956, cloneCount: 95, author: "Astris", date: "Mar 3",
  },
  {
    id: "untitled-1",
    slug: "untitled-1",
    name: "untitled",
    story: "A community design from the ASTRIS gallery.",
    concept: "Proof that the best designs sometimes come without a name.",
    features: [
      { title: "Cool Quartz", content: "Clear and frosted quartz beads form a luminous, cool-toned base." },
      { title: "Silver Anchor", content: "A single silver spacer grounds the palette." },
    ],
    images: ["https://assets.myastris.com/designs/e4d5ef26-5a98-4d63-b06a-cbf2929379d6.png"],
    imageAlt: "Untitled community bracelet design",
    beads: ["FkC10","FkC10","FkC10","FkC10","FkC10","v9CWs","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","v9CWs","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10","FkC10"],
    price: 30.37, originalPrice: 40.50, discountRate: 25, beadCount: 30, wristSize: 158, viewCount: 2500, cloneCount: 14, author: "山不语", date: "Mar 27",
  },
];

export const REVIEWS = [
  { name: "Maya R.", location: "Brooklyn, NY", rating: 5, title: "My new daily wear", body: "I designed a bracelet for my sister's birthday and ended up keeping it.", design: "Ethereal Serenity" },
  { name: "Daniel K.", location: "Austin, TX", rating: 5, title: "Better than I expected", body: "Was nervous about designing online but the tool is genuinely fun.", design: "The Midnight Sentinel" },
  { name: "Priya S.", location: "London, UK", rating: 4, title: "Beautiful, shipping took a bit", body: "The bracelet itself is stunning — the Moonstone has real flash.", design: "Aura of Affluence" },
  { name: "Tomás L.", location: "Madrid, ES", rating: 5, title: "Gift-ready and meaningful", body: "Designed one for my partner with stones that matched our anniversary.", design: "The Crimson Eden" },
];

export const HERO_BANNERS = [
  "https://assets.myastris.com/home-banner/1.webp",
  "https://assets.myastris.com/home-banner/2.webp",
  "https://assets.myastris.com/home-banner/3.webp",
  "https://assets.myastris.com/home-banner/4.webp",
];

export const PRODUCT_DETAIL_TABS = [
  "https://assets.myastris.com/product-detail/tab1-1.webp",
  "https://assets.myastris.com/product-detail/tab2-1.webp",
  "https://assets.myastris.com/product-detail/tab3-1.webp",
  "https://assets.myastris.com/product-detail/tab4-1.webp",
  "https://assets.myastris.com/product-detail/tab5-1.webp",
];