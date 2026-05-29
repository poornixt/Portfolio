const words = [
  "Editorial",
  "Campaign",
  "Celebrity",
  "Creative Direction",
  "Lookbooks",
  "Set Styling",
  "Wardrobe",
];

export function Marquee() {
  const row = [...words, ...words];
  return (
    <div className="border-y border-ink bg-ink py-5 text-cream">
      <div className="flex w-max animate-marquee gap-8 whitespace-nowrap will-change-transform">
        {row.map((w, i) => (
          <span
            key={i}
            className="flex items-center gap-8 font-display text-3xl font-medium md:text-4xl"
          >
            {w}
            <span className="text-pink">✺</span>
          </span>
        ))}
      </div>
    </div>
  );
}
