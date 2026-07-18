export default function Guide() {
  const steps = [
    {
      step: "01",
      title: "Choose Your Stones",
      description:
        "Browse our Gem Library and select the crystals that resonate with your intention. Each stone carries unique energy — mix and match to create your perfect combination.",
    },
    {
      step: "02",
      title: "Open the Designer",
      description:
        "Click 'Start Designing' to enter our online studio. You'll see a blank bracelet canvas ready for your creative vision.",
    },
    {
      step: "03",
      title: "Add Beads to Your Bracelet",
      description:
        "Click any bead from the library to add it to your bracelet. Arrange them in any order — each bead snaps into place on the string.",
    },
    {
      step: "04",
      title: "Adjust Size & Fit",
      description:
        "Use the wrist size slider to set your perfect fit. Choose from S (15cm), M (17cm), or L (19cm). The bead count adjusts automatically.",
    },
    {
      step: "05",
      title: "Preview & Refine",
      description:
        "Review your design in real-time. Remove beads by clicking them on the bracelet. Swap colors and stones until it feels exactly right.",
    },
    {
      step: "06",
      title: "Add to Cart & Checkout",
      description:
        "Once satisfied, click 'Add to Cart'. Your custom bracelet will be handcrafted by our artisans and shipped within 3-5 business days.",
    },
  ];

  const faqs = [
    {
      q: "How long does shipping take?",
      a: "All orders are handcrafted within 3-5 business days. Standard shipping takes 5-10 business days. Express options available at checkout.",
    },
    {
      q: "Can I return a custom bracelet?",
      a: "Since each piece is made to order, we accept returns within 14 days for manufacturing defects. Design changes can be made within 2 hours of ordering.",
    },
    {
      q: "Are the stones real?",
      a: "Yes. Every gemstone is 100% natural, ethically sourced, and hand-polished. No synthetics or imitations.",
    },
    {
      q: "How do I clean my bracelet?",
      a: "Gently wipe with a soft, dry cloth. Avoid water, chemicals, and prolonged sun exposure. Cleanse energetically with moonlight or sage.",
    },
    {
      q: "Can I save my design for later?",
      a: "Your design is automatically saved in your browser. Create an account to save multiple designs and access them from any device.",
    },
  ];

  return (
    <div className="max-w-[1000px] mx-auto px-4 lg:px-8 py-16">
      {/* Title */}
      <div className="text-center mb-16">
        <h1 className="font-serif text-4xl lg:text-5xl text-ink mb-4">
          How It Works
        </h1>
        <p className="text-ink/60 text-sm tracking-[0.1em] uppercase">
          Your step-by-step guide to designing the perfect bracelet
        </p>
      </div>

      {/* Steps */}
      <div className="space-y-6 mb-20">
        {steps.map((s, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-ink/5 flex gap-6 items-start"
          >
            <span className="font-serif text-3xl text-rose flex-shrink-0">
              {s.step}
            </span>
            <div>
              <h3 className="font-serif text-xl text-ink mb-2">{s.title}</h3>
              <p className="text-ink/60 text-sm leading-relaxed">
                {s.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* FAQ */}
      <div>
        <h2 className="font-serif text-3xl text-ink text-center mb-10">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 shadow-sm border border-ink/5"
            >
              <h3 className="font-medium text-ink mb-2">{faq.q}</h3>
              <p className="text-ink/60 text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}