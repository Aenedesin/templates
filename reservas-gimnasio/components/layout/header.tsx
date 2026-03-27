"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

import { siteConfig } from "@/config/site";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[color:rgba(5,7,10,0.72)] backdrop-blur-xl shadow-[0_14px_60px_rgba(0,0,0,0.55)]">
      <div className="border-b border-white/10 bg-white/4">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white/70 sm:px-6 lg:px-8">
          <span>{siteConfig.topBannerLeft}</span>
          <span className="hidden sm:inline">{siteConfig.topBannerRight}</span>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#inicio" className="flex flex-col">
          <span className="font-display text-2xl text-white">
            {siteConfig.logo.wordmarkTop}
          </span>
          <span className="-mt-1 text-xs uppercase tracking-[0.34em] text-white/55">
            {siteConfig.logo.wordmarkBottom}
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {siteConfig.navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-sm font-medium text-white/75 transition hover:text-white after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-[var(--color-accent)] after:transition-all hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="#reservas" className="btn-primary hidden sm:inline-flex">
            Reservar
          </a>
          <a
            href={siteConfig.whatsappCta.href}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary hidden sm:inline-flex"
          >
            {siteConfig.whatsappCta.label}
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/6 text-white shadow-[0_18px_48px_rgba(0,0,0,0.35)] lg:hidden"
            aria-label="Abrir menu"
          >
            <Menu size={18} />
          </button>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/45"
            aria-label="Cerrar menu"
            onClick={() => setOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-[86%] max-w-sm border-l border-white/10 bg-[color:rgba(5,7,10,0.96)] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.65)]">
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="font-display text-3xl tracking-[0.08em] text-white">
                  {siteConfig.logo.wordmarkTop}
                </span>
                <span className="-mt-1 text-xs uppercase tracking-[0.34em] text-white/55">
                  {siteConfig.logo.wordmarkBottom}
                </span>
              </div>
              <button
                type="button"
                className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/6 text-white"
                aria-label="Cerrar menu"
                onClick={() => setOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <nav className="mt-10 flex flex-col gap-2">
              {siteConfig.navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-2xl px-4 py-3 text-base font-semibold text-white/85 transition hover:bg-white/6"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-8 grid gap-3">
              <a
                href="#reservas"
                className="btn-primary justify-center"
                onClick={() => setOpen(false)}
              >
                Reservar
              </a>
              <a
                href={siteConfig.whatsappCta.href}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary justify-center"
                onClick={() => setOpen(false)}
              >
                {siteConfig.whatsappCta.label}
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
