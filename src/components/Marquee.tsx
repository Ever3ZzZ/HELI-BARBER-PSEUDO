/** Бегущая строка с услугами. Серверный компонент — без интерактивности. */

const ITEMS = [
  "Haarschnitt",
  "Bartrasur",
  "Skin Fade",
  "Kinderhaarschnitt",
  "Augenbrauen",
  "Haare waschen",
] as const;

export function Marquee() {
  return (
    <div aria-hidden="true" className="relative overflow-hidden border-y border-gold/15 bg-bg-2 py-5">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {/* Две одинаковые группы — бесшовный бесконечный цикл (сдвиг на -50%) */}
      {[0, 1].map((setIndex) => (
        <div key={setIndex} className="flex items-center">
          {ITEMS.map((item) => (
            <span
              key={`${setIndex}-${item}`}
              className="whitespace-nowrap px-7 font-serif text-xl uppercase tracking-[0.3em] text-ink/55"
            >
              {item} <span className="text-sm text-gold">✦</span>
            </span>
          ))}
        </div>
      ))}
      </div>
    </div>
  );
}
