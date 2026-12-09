"use client";
import { useEffect, useState } from "react";
import Icon from "./Icon";
import { company, nav } from "@/lib/site";

export default function Header({ home = true }: { home?: boolean }) {
  const [open, setOpen] = useState(false);
  const base = home ? "" : "/";

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 h-[var(--header-h)] border-b border-line bg-white">
        <div className="mx-auto flex h-full max-w-container items-center justify-between px-5 md:px-10">
          <a href={`${base}#top`} className="flex items-baseline gap-2 text-ink" aria-label="제이피 디자인 처음으로">
            <span className="text-[20px] md:text-[22px] font-extrabold tracking-[-0.03em]">제이피 디자인</span>
            <span className="hidden sm:inline text-[12px] font-medium tracking-[0.12em] text-sub">JP DESIGN</span>
          </a>

          <nav aria-label="주 메뉴" className="hidden lg:flex items-center gap-9 text-[15px] font-medium text-ink">
            {nav.map((n) => (
              <a key={n.href} href={`${base}${n.href}`} className="py-2 hover:text-primary transition-colors">
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`${base}#quote`}
              className="hidden md:inline-flex h-11 items-center px-4 text-[15px] font-semibold text-ink border border-ink/80 hover:bg-ink hover:text-white transition-colors"
            >
              견적문의
            </a>
            <a
              href={`tel:${company.tel}`}
              className="hidden md:inline-flex h-11 items-center gap-2 bg-primary px-4 text-[15px] font-semibold text-white hover:bg-primary-hover transition-colors tnum"
            >
              <Icon name="phone" size={17} />
              {company.phone}
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="lg:hidden -mr-2 inline-flex h-12 w-12 items-center justify-center text-ink"
              aria-label="메뉴 열기"
              aria-expanded={open}
              aria-controls="mnav"
            >
              <Icon name="menu" size={24} />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mnav"
        className={`fixed inset-0 z-[60] flex flex-col bg-ink text-white transition-opacity duration-200 lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        aria-hidden={!open}
      >
        <div className="flex h-[var(--header-h)] items-center justify-between px-5 md:px-10 border-b border-white/10">
          <span className="text-[20px] font-extrabold tracking-[-0.03em]">제이피 디자인</span>
          <button type="button" onClick={() => setOpen(false)} className="-mr-2 inline-flex h-12 w-12 items-center justify-center" aria-label="메뉴 닫기" tabIndex={open ? 0 : -1}>
            <Icon name="x" size={24} />
          </button>
        </div>
        <nav aria-label="모바일 메뉴" className="flex flex-col px-5 md:px-10 pt-6">
          {[...nav, { href: "#quote", label: "견적문의" }].map((n) => (
            <a
              key={n.href}
              href={`${base}${n.href}`}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
              className="border-b border-white/10 py-5 text-[24px] font-bold tracking-[-0.02em]"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <a href={`tel:${company.tel}`} tabIndex={open ? 0 : -1} className="mt-auto mx-5 md:mx-10 mb-8 flex items-center gap-3 text-[22px] font-bold text-accent tnum">
          <Icon name="phone" size={22} />
          {company.phone}
        </a>
      </div>
    </>
  );
}
