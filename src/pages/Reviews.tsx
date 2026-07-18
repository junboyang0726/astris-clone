import { REVIEWS } from "../data";

export default function Reviews() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 lg:px-8 py-16">
      {/* Title */}
      <div className="text-center mb-14">
        <h1 className="font-serif text-4xl lg:text-5xl text-ink mb-4">
          Customer Reviews
        </h1>
        <p className="text-ink/60 text-sm tracking-[0.1em] uppercase">
          Real feedback from designers worldwide
        </p>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {REVIEWS.map((review, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow border border-ink/5"
          >
            {/* Stars */}
            <div className="flex gap-1 mb-4">
              {Array.from({ length: 5 }).map((_, j) => (
                <span
                  key={j}
                  className={j < review.rating ? "text-amber-400" : "text-ink/15"}
                  style={{ fontSize: "18px" }}
                >
                  ★
                </span>
              ))}
            </div>

            {/* Title */}
            <h3 className="font-serif text-xl text-ink mb-3">
              {review.title}
            </h3>

            {/* Body */}
            <p className="text-ink/70 text-sm leading-relaxed mb-6">
              {review.body}
            </p>

            {/* Author & Design */}
            <div className="flex items-center justify-between border-t border-ink/5 pt-4">
              <div>
                <p className="text-ink font-medium text-sm">{review.name}</p>
                <p className="text-ink/40 text-xs">{review.location}</p>
              </div>
              <span className="text-xs text-ink/40 bg-ink/5 px-3 py-1 rounded-full">
                {review.design}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}