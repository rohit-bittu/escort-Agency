const words = [
  "Kolkata Escorts",
  "Park Street",
  "Salt Lake",
  "New Town",
  "5-Star Outcalls",
  "Discreet Companionship",
  "Ballygunge",
  "VIP Agency",
];

export default function Marquee() {
  const list = [...words, ...words];
  return (
    <div className="border-y border-cream/10 py-6 overflow-hidden bg-ink">
      <div className="marquee-track">
        {[...list, ...list].map((w, i) => (
          <span
            key={i}
            className="flex items-center font-display text-3xl md:text-5xl px-8 text-cream/20 whitespace-nowrap"
          >
            {w}
            <span className="mx-8 text-sand/50">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
