"use client";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import Icon from "./Icon";
import { works } from "@/lib/site";

type Item = { src: string; w: number; h: number; workId: string; title: string; idx: number; total: number };

const ALL = "all";
const FIRST = 12;

export default function Works() {
  const [tab, setTab] = useState<string>(ALL);
  const [more, setMore] = useState(false);
  const [lb, setLb] = useState<number | null>(null);

  // 다른 섹션(시공 분야 카드)에서 #works-<id> 로 들어오면 해당 탭을 연다
  useEffect(() => {
    const sync = () => {
      const m = location.hash.match(/^#works-(\w+)/);
      if (m && works.some((w) => w.id === m[1])) {
        setTab(m[1]);
        setMore(false);
        document.getElementById("works")?.scrollIntoView();
      }
    };
    sync();
    addEventListener("hashchange", sync);
    return () => removeEventListener("hashchange", sync);
  }, []);

  const items: Item[] = useMemo(() => {
    const list = tab === ALL ? works : works.filter((w) => w.id === tab);
    if (tab === ALL) {
      // 전체 보기: 현장마다 한 장씩 돌아가며 섞어 보여 준다
      const out: Item[] = [];
      const max = Math.max(...list.map((w) => w.photos.length));
      for (let i = 0; i < max; i++)
        list.forEach((w) => w.photos[i] && out.push({ ...w.photos[i], workId: w.id, title: w.title, idx: i + 1, total: w.photos.length }));
      return out;
    }
    return list.flatMap((w) => w.photos.map((p, i) => ({ ...p, workId: w.id, title: w.title, idx: i + 1, total: w.photos.length })));
  }, [tab]);

  const shown = more ? items : items.slice(0, FIRST);
  const current = works.find((w) => w.id === tab);

  const close = useCallback(() => setLb(null), []);
  const move = useCallback((d: number) => setLb((v) => (v === null ? v : (v + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (lb === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    document.body.style.overflow = "hidden";
    addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      removeEventListener("keydown", onKey);
    };
  }, [lb, close, move]);

  const tabs = [{ id: ALL, title: "전체", count: works.reduce((s, w) => s + w.photos.length, 0) }, ...works.map((w) => ({ id: w.id, title: w.title, count: w.photos.length }))];

  return (
    <>
      <div role="tablist" aria-label="시공사진 분류" className="mt-10 -mx-5 px-5 md:mx-0 md:px-0 flex gap-x-7 overflow-x-auto border-b border-line">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => {
              setTab(t.id);
              setMore(false);
            }}
            className={`relative h-12 shrink-0 text-[15px] md:text-[16px] font-semibold transition-colors ${
              tab === t.id ? "text-ink after:absolute after:inset-x-0 after:-bottom-px after:h-[2px] after:bg-primary" : "text-sub hover:text-ink"
            }`}
          >
            {t.title}
            <span className="ml-1.5 text-[13px] font-medium text-sub tnum">{t.count}</span>
          </button>
        ))}
      </div>

      {current && (
        <p className="mt-5 text-[15px] text-sub">
          {current.title}
          {current.date && <span className="tnum"> · {current.date}</span>}
          {current.note && <span> · {current.note}</span>}
        </p>
      )}

      <ul className={`grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-3 ${current ? "mt-5" : "mt-8"}`}>
        {shown.map((p, i) => (
          <li key={p.src}>
            <button type="button" onClick={() => setLb(i)} className="group relative block w-full aspect-[4/3] overflow-hidden bg-surface" aria-label={`${p.title} 사진 ${p.idx} 크게 보기`}>
              <Image
                src={p.src}
                alt={`${p.title} 시공 현장 사진 ${p.idx}`}
                fill
                sizes="(min-width: 960px) 25vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              {tab === ALL && (
                <span className="absolute left-0 bottom-0 bg-ink/80 px-2.5 py-1.5 text-[12px] md:text-[13px] font-medium text-white">{p.title}</span>
              )}
            </button>
          </li>
        ))}
      </ul>

      {items.length > FIRST && !more && (
        <div className="mt-10 text-center">
          <button type="button" onClick={() => setMore(true)} className="inline-flex h-[52px] items-center gap-2 border border-ink px-7 text-[16px] font-semibold text-ink hover:bg-ink hover:text-white transition-colors">
            사진 {items.length - FIRST}장 더 보기
          </button>
        </div>
      )}

      {lb !== null && items[lb] && (
        <div role="dialog" aria-modal="true" aria-label="시공사진 크게 보기" className="fixed inset-0 z-[70] flex flex-col bg-black/95 text-white" onClick={(e) => e.target === e.currentTarget && close()}>
          <div className="flex h-16 items-center justify-between px-4 md:px-8">
            <p className="text-[15px]">
              {items[lb].title} <span className="text-white/60 tnum">{items[lb].idx} / {items[lb].total}</span>
            </p>
            <button type="button" onClick={close} className="inline-flex h-12 w-12 items-center justify-center" aria-label="닫기">
              <Icon name="x" size={26} />
            </button>
          </div>
          <div className="relative flex-1 mx-4 md:mx-20 mb-6" onClick={(e) => e.target === e.currentTarget && close()}>
            <Image src={items[lb].src} alt={`${items[lb].title} 시공 현장 사진 ${items[lb].idx}`} fill sizes="100vw" className="object-contain" />
          </div>
          <button type="button" onClick={() => move(-1)} className="absolute left-1 md:left-4 top-1/2 -translate-y-1/2 inline-flex h-12 w-12 items-center justify-center" aria-label="이전 사진">
            <Icon name="chevron-left" size={30} />
          </button>
          <button type="button" onClick={() => move(1)} className="absolute right-1 md:right-4 top-1/2 -translate-y-1/2 inline-flex h-12 w-12 items-center justify-center" aria-label="다음 사진">
            <Icon name="chevron-right" size={30} />
          </button>
        </div>
      )}
    </>
  );
}
