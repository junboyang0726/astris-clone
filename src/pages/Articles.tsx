export default function Articles() {
  const articles = [
    {
      id: 1,
      title: "How to Choose Your Crystal Bracelet",
      date: "March 15, 2026",
      category: "Guide",
      excerpt:
        "A complete guide to selecting the right gemstones for your energy, intention, and personal style. Learn how different stones work together.",
      image: "https://i.postimg.cc/9wWX8sC4/imgi-119-92daab4e-62ff-454c-85cd-ba19d302203e.png",
    },
    {
      id: 2,
      title: "The Science of Crystal Healing",
      date: "February 28, 2026",
      category: "Education",
      excerpt:
        "Exploring the intersection of ancient crystal wisdom and modern vibrational science. What researchers are discovering about mineral energy.",
      image: "https://i.postimg.cc/9wWX8sC4/imgi-119-92daab4e-62ff-454c-85cd-ba19d302203e.png",
    },
    {
      id: 3,
      title: "Zodiac Stones: Find Your Perfect Match",
      date: "February 10, 2026",
      category: "Astrology",
      excerpt:
        "Every zodiac sign has gemstones that amplify its strengths and balance its challenges. Discover which crystals align with your star chart.",
      image: "https://i.postimg.cc/9wWX8sC4/imgi-119-92daab4e-62ff-454c-85cd-ba19d302203e.png",
    },
    {
      id: 4,
      title: "Caring for Your Gemstone Jewelry",
      date: "January 22, 2026",
      category: "Care",
      excerpt:
        "Tips for cleansing, charging, and storing your crystal bracelets to keep their energy vibrant and their appearance beautiful for years.",
      image: "https://i.postimg.cc/9wWX8sC4/imgi-119-92daab4e-62ff-454c-85cd-ba19d302203e.png",
    },
    {
      id: 5,
      title: "The Meaning Behind Popular Gemstones",
      date: "January 5, 2026",
      category: "Education",
      excerpt:
        "From Amethyst to Tiger Eye — a deep dive into the history, lore, and metaphysical properties of the world's most beloved crystals.",
      image: "https://i.postimg.cc/9wWX8sC4/imgi-119-92daab4e-62ff-454c-85cd-ba19d302203e.png",
    },
    {
      id: 6,
      title: "How to Layer and Stack Bracelets",
      date: "December 18, 2025",
      category: "Style",
      excerpt:
        "Master the art of bracelet stacking. Learn which stones complement each other visually and energetically for the perfect wrist stack.",
      image: "https://i.postimg.cc/9wWX8sC4/imgi-119-92daab4e-62ff-454c-85cd-ba19d302203e.png",
    },
  ];

  return (
    <div className="max-w-[1200px] mx-auto px-4 lg:px-8 py-16">
      {/* Title */}
      <div className="text-center mb-14">
        <h1 className="font-serif text-4xl lg:text-5xl text-ink mb-4">
          Articles
        </h1>
        <p className="text-ink/60 text-sm tracking-[0.1em] uppercase">
          Crystal wisdom, styling guides, and energy insights
        </p>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.map((article) => (
          <div
            key={article.id}
            className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-ink/5 group cursor-pointer"
          >
            {/* Image */}
            <div className="h-48 overflow-hidden">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-[10px] font-medium tracking-[0.15em] uppercase text-rose bg-rose/10 px-2 py-1 rounded-full">
                  {article.category}
                </span>
                <span className="text-xs text-ink/40">{article.date}</span>
              </div>

              <h3 className="font-serif text-lg text-ink mb-2 group-hover:text-rose transition-colors">
                {article.title}
              </h3>

              <p className="text-ink/60 text-sm leading-relaxed">
                {article.excerpt}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}