import Header from "./Header";
import Footer from "./Footer";
import MobileBar from "./MobileBar";

export default function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <Header home={false} />
      <main className="pt-[var(--header-h)]">
        <article className="mx-auto max-w-[820px] px-5 md:px-10 py-16 md:py-24">
          <h1 className="text-[30px] md:text-[38px] font-bold tracking-[-0.02em] text-ink">{title}</h1>
          <p className="mt-3 text-[14px] text-sub">시행일 {updated}</p>
          <div className="mt-10 border-t border-ink pt-2 text-[16px] leading-[1.8] [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-[19px] [&_h2]:font-bold [&_h2]:text-ink [&_li]:pl-4 [&_li]:relative [&_li]:before:content-[''] [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:top-[0.85em] [&_li]:before:h-px [&_li]:before:w-2 [&_li]:before:bg-sub">
            {children}
          </div>
        </article>
      </main>
      <Footer home={false} />
      <MobileBar home={false} />
    </>
  );
}
