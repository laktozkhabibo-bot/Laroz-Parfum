const WORDS = ["عود", "Oud", "مسك", "Misk", "عنبر", "Amber", "شرقي", "Oryantal", "ورد", "Gül", "زعفران", "Saffron"];

function Row({ words, dark }: { words: string[]; dark?: boolean }) {
  return (
    <div className="flex shrink-0 items-center">
      {words.map((w, i) => (
        <span key={i} className="flex items-center">
          <span dir="auto" className={`font-display px-6 text-lg md:px-9 md:text-2xl ${dark ? "text-white/80" : "text-night"}`}>
            {w}
          </span>
          <span className={`h-2 w-2 rotate-45 ${dark ? "bg-gold" : "bg-night"}`} />
        </span>
      ))}
    </div>
  );
}

/** Two crossing bands of scent words that drift slowly in opposite directions. */
export function Ribbon() {
  const words = [...WORDS, ...WORDS];
  return (
    <div className="relative -mt-2 overflow-hidden py-12 md:py-20" aria-hidden>
      <div className="ribbon-back absolute inset-x-[-12%] top-1/2 -translate-y-1/2 rotate-3 bg-night-soft py-3 md:py-4 rtl:-rotate-3">
        <div className="marquee" style={{ ["--speed" as string]: "90s", animationDirection: "reverse" }}>
          <Row words={words} dark />
          <Row words={words} dark />
        </div>
      </div>
      <div className="ribbon relative mx-[-12%] bg-gold py-3 shadow-[0_18px_40px_-24px_rgba(201,152,50,.9)] md:py-4">
        <div className="marquee" style={{ ["--speed" as string]: "70s" }}>
          <Row words={words} />
          <Row words={words} />
        </div>
      </div>
    </div>
  );
}
