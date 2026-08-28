import Image from "next/image";
import { SITE } from "@/data/site";

/** Минималистичный футер с золотой линией */
export function Footer() {
  return (
    <footer className="border-t border-gold/15 bg-bg-2">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-10 text-center md:flex-row md:px-7 md:text-left">
        <div className="flex items-center gap-3">
          <Image src="/img/logo.png" alt="HELI Barbershop Logo" width={38} height={38} className="rounded-full" />
          <div className="leading-tight">
            <b className="font-serif text-lg font-bold tracking-[0.16em]">
              HELI<span className="text-gold">.</span>
            </b>
            <p className="text-[10px] uppercase tracking-[0.28em] text-ink/60">Barbershop · {SITE.city}</p>
          </div>
        </div>

        <p className="text-[12.5px] text-ink/60">
          {SITE.address.street}, {SITE.address.zip} {SITE.address.city} ·{" "}
          <a href={SITE.phoneHref} className="text-gold-light hover:underline">
            {SITE.phoneDisplay}
          </a>
        </p>

        <div className="flex items-center gap-5 text-[12.5px]">
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="uppercase tracking-[0.16em] text-ink/60 transition-colors hover:text-gold-light"
          >
            Instagram
          </a>
          <span className="text-gold">✦</span>
          <span className="text-ink/40">© {new Date().getFullYear()} HELI Barbershop</span>
        </div>
      </div>
    </footer>
  );
}
