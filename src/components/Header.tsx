"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { MagneticButton } from "@/components/MagneticButton";
import { SITE } from "@/data/site";

/** Пункты навигации — массив объектов с выведенным типом */
const NAV_LINKS = [
  { href: "#ueber", label: "Über uns" },
  { href: "#preise", label: "Preise" },
  { href: "#galerie", label: "Galerie" },
  { href: "#kontakt", label: "Kontakt" },
] as const;

/**
 * Шапка: прозрачная наверху, после скролла — «стекло» с блюром.
 * На мобильных — бургер и полноэкранное меню.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Блокируем скролл страницы, пока открыто мобильное меню
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Подсказка «Alle Leistungen im Menü» для мобильных:
  // появляется после прелоадера и сама исчезает через несколько секунд
  const [hintVisible, setHintVisible] = useState(false);

  useEffect(() => {
    const showTimer = window.setTimeout(() => setHintVisible(true), 2100);
    const hideTimer = window.setTimeout(() => setHintVisible(false), 10000);
    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[80] transition-all duration-500 ${
          scrolled ? "border-b border-gold/15 bg-bg/70 backdrop-blur-xl" : ""
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 md:px-7">
          {/* Логотип */}
          <a href="#hero" className="z-[95] flex items-center gap-3" aria-label="KLINGE & STIL – Startseite">
            <Image
              src="/img/logo.svg"
              alt="KLINGE & STIL Logo"
              width={44}
              height={44}
              className="rounded-full shadow-[0_0_0_1px_rgba(201,163,92,0.4),0_4px_18px_rgba(0,0,0,0.5)]"
            />
            <span className="flex flex-col leading-tight">
              <span className="font-serif text-xl font-bold tracking-[0.18em]">
                KLINGE <span className="text-gold">&amp; STIL</span>
              </span>
              <span className="text-[9.5px] uppercase tracking-[0.34em] text-ink/60">BARBERSHOP</span>
            </span>
          </a>

          {/* Навигация для десктопа */}
          <nav className="hidden items-center gap-8 md:flex" aria-label="Hauptnavigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-1.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-ink/60 transition-colors duration-300 hover:text-ink"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 h-px w-full origin-right scale-x-0 bg-gold transition-transform duration-500 ease-luxe group-hover:origin-left group-hover:scale-x-100" />
              </a>
            ))}
            <MagneticButton href={SITE.whatsappHref} external className="!px-6 !py-3 !text-[11.5px]">
              Termin buchen
            </MagneticButton>
          </nav>

          {/* Бургер для мобильных: три полноценные полоски на заметной круглой подложке */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Menü schließen" : "Menü öffnen"}
            className="relative z-[95] h-11 w-11 rounded-full border border-white/20 bg-white/[0.06] backdrop-blur-sm transition-colors duration-300 active:border-gold/50 md:hidden"
          >
            <span
              className={`absolute left-[11px] right-[11px] h-[2px] rounded-full bg-ink transition-all duration-400 ease-luxe ${
                menuOpen ? "top-[20px] rotate-45" : "top-[14px]"
              }`}
            />
            <span
              className={`absolute left-[11px] right-[11px] top-[20px] h-[2px] rounded-full bg-ink transition-all duration-400 ease-luxe ${
                menuOpen ? "scale-x-0 opacity-0" : ""
              }`}
            />
            <span
              className={`absolute left-[11px] right-[11px] h-[2px] rounded-full bg-ink transition-all duration-400 ease-luxe ${
                menuOpen ? "top-[20px] -rotate-45" : "top-[26px]"
              }`}
            />
          </button>
        </div>
      </header>

      {/* Мобильная подсказка рядом с бургером — куда смотреть за разделами.
          Нажатие на неё сразу открывает меню */}
      <button
        type="button"
        tabIndex={hintVisible && !menuOpen ? 0 : -1}
        onClick={() => {
          setHintVisible(false);
          setMenuOpen(true);
        }}
        className={`fixed right-4 top-[72px] z-[85] flex items-center gap-2 rounded-full border border-gold/35 bg-bg/85 py-2.5 pl-4 pr-3.5 text-[10.5px] font-bold uppercase tracking-[0.18em] text-gold-light shadow-[0_12px_34px_rgba(0,0,0,0.5)] backdrop-blur-md transition-all duration-500 ease-luxe md:hidden ${
          hintVisible && !menuOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2.5 opacity-0"
        }`}
      >
        Alle Leistungen im Menü
        <span aria-hidden="true" className="text-[13px] text-gold">↗</span>
      </button>

      {/* Полноэкранное мобильное меню */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-[90] flex flex-col justify-center bg-bg/90 px-8 backdrop-blur-2xl transition-[opacity,visibility] duration-500 ${
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        {/* Кнопка закрытия меню — внутри оверлея, поэтому всегда поверх него */}
        <button
          type="button"
          onClick={() => setMenuOpen(false)}
          aria-label="Menü schließen"
          className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-lg text-ink transition-colors duration-300 hover:border-gold hover:text-gold-light"
        >
          ✕
        </button>

        {NAV_LINKS.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            style={{ transitionDelay: menuOpen ? `${80 + i * 80}ms` : "0ms" }}
            className={`flex items-center justify-between border-b border-white/10 py-3 font-serif text-4xl font-semibold transition-all duration-500 ease-luxe ${
              menuOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            {link.label}
            <span className="font-sans text-xs tracking-[0.3em] text-gold">0{i + 1}</span>
          </a>
        ))}
        <div
          style={{ transitionDelay: menuOpen ? "420ms" : "0ms" }}
          className={`mt-9 transition-all duration-500 ease-luxe ${
            menuOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <MagneticButton href={SITE.whatsappHref} external>
            Jetzt Termin vereinbaren
          </MagneticButton>
        </div>
      </div>
    </>
  );
}
