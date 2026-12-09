import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Header home={false} />
      <main className="pt-[var(--header-h)]">
        <div className="mx-auto max-w-[820px] px-5 md:px-10 py-28 md:py-40">
          <p className="text-[15px] font-semibold text-primary tnum">404</p>
          <h1 className="mt-3 text-[30px] md:text-[38px] font-bold tracking-[-0.02em] text-ink">찾으시는 페이지가 없습니다</h1>
          <a href="/" className="mt-8 inline-flex h-[52px] items-center bg-primary px-6 text-[16px] font-semibold text-white">
            처음으로
          </a>
        </div>
      </main>
      <Footer home={false} />
    </>
  );
}
