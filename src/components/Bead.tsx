import { BEAD_BY_CODE } from "../data";

export function Bead({
  code,
  size = 36,
  className = "",
}: {
  code: string;
  size?: number;
  className?: string;
}) {
  const mat = BEAD_BY_CODE[code];
  if (!mat) return null;
  const [c1, c2] = mat.gradient;

  return (
    <div
      className={`bead-slot relative rounded-full shrink-0 overflow-hidden ${className}`}
      style={{
        width: size,
        height: size,
        boxShadow: `0 2px 8px rgba(0,0,0,0.2), inset 0 0 0 1px rgba(0,0,0,0.08)`,
      }}
      title={mat.name}
    >
      {mat.image ? (
        <img
          src={mat.image}
          alt={mat.name}
          className="w-full h-full object-cover rounded-full"
        />
      ) : (
        <div
          className="w-full h-full"
          style={{
            background: `radial-gradient(circle at 32% 28%, ${c1} 0%, ${c1} 18%, ${c2} 78%, ${c2} 100%)`,
            boxShadow: `inset -${size * 0.08}px -${size * 0.08}px ${size * 0.18}px rgba(0,0,0,0.35), inset ${size * 0.06}px ${size * 0.06}px ${size * 0.12}px rgba(255,255,255,0.18)`,
          }}
        >
          <div
            className="absolute rounded-full"
            style={{
              width: size * 0.28,
              height: size * 0.28,
              top: size * 0.18,
              left: size * 0.22,
              background: "radial-gradient(circle, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0) 70%)",
            }}
          />
        </div>
      )}
    </div>
  );
}

export function BraceletStrand({
  beads,
  beadSize = 28,
  gap = 2,
  className = "",
}: {
  beads: string[];
  beadSize?: number;
  gap?: number;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap items-center justify-center ${className}`} style={{ gap }}>
      {beads.map((code, i) => (
        <Bead key={i} code={code} size={beadSize} />
      ))}
    </div>
  );
}