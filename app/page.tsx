import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import SectionHead from "@/components/SectionHead";
import Works from "@/components/Works";
import QuoteForm from "@/components/QuoteForm";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import { company, mainServices, otherServices, notices, works } from "@/lib/site";

const wrap = "mx-auto max-w-container px-5 md:px-10";

const promises = [
  { t: "30년 현장 기준", d: "공간을 직접 보고 그 자리에 맞는 시공 방법을 고릅니다." },
  { t: "마감 점검", d: "시공 전에 현장 조건을 확인하고, 끝난 뒤 마감 상태를 직접 살핍니다." },
  { t: "시공 후 관리", d: "공사가 끝난 뒤에도 손볼 곳이 생기면 다시 찾아갑니다." },
];

const mapQuery = encodeURIComponent("경기 의정부시 오목로 150");

export default function Home() {
  return (
    <>
      <Header />
      <main id="top" className="pt-[var(--header-h)]">
        {/* 첫 화면 */}
        <section aria-label="제이피 디자인 소개" className="relative flex min-h-[78svh] md:min-h-[calc(100svh-var(--header-h))] items-end overflow-hidden bg-ink">
          <Image
            src="/images/hero.jpg"
            alt="검은 프레임 유리 칸막이로 나눈 사무실 복도"
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.10)_0%,rgba(0,0,0,.18)_45%,rgba(0,0,0,.68)_100%)]" />
          <div className={`${wrap} relative w-full pb-14 md:pb-20`}>
            <h1 className="text-[32px] md:text-[44px] font-bold leading-[1.3] tracking-[-0.03em] text-white">
              쓰는 방식에 맞춰 <br className="sm:hidden" />
              나누는 칸막이
              <br />
              의정부 제이피 디자인
            </h1>
            <p className="mt-5 max-w-[560px] text-[16px] md:text-[18px] leading-[1.7] text-white/85">
              유리·랩핑·SGP·석고 칸막이 시공부터 철거, 인테리어 공사까지 직접 맡습니다.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a href={`tel:${company.tel}`} className="inline-flex h-14 items-center gap-2.5 bg-white px-6 text-[17px] font-bold text-ink hover:bg-surface transition-colors tnum">
                <Icon name="phone" size={19} />
                {company.phone} 전화 상담
              </a>
              <a href="#quote" className="inline-flex items-center gap-2 border-b border-white/60 pb-1 text-[16px] font-semibold text-white hover:border-white">
                견적 문의하기
                <Icon name="arrow-right" size={17} />
              </a>
            </div>
          </div>
        </section>

        {/* 회사소개 */}
        <section id="about" className="section">
          <div className={`${wrap} grid gap-12 lg:grid-cols-12 lg:gap-16 items-center`}>
            <div className="lg:col-span-6">
              <SectionHead label="회사소개" title="현장을 먼저 보고, 맞는 칸막이를 정합니다" />
              <p className="rv mt-7 max-w-[620px] text-[16px] md:text-[17px] leading-[1.8]">
                같은 칸막이라도 사무실, 학원, 공장마다 필요한 구성이 다릅니다. 제이피 디자인은 30년 동안 현장을 다니며 공간의 쓰임과 조건을 확인한 뒤 시공 방법을 정해 왔습니다. 칸막이 시공부터 철거와 A/S까지 한 곳에서
                맡습니다.
              </p>
              <dl className="rv mt-10 border-t border-ink">
                {promises.map((p) => (
                  <div key={p.t} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[150px_1fr] sm:gap-6">
                    <dt className="text-[17px] font-bold text-ink">{p.t}</dt>
                    <dd className="text-[16px] leading-[1.7]">{p.d}</dd>
                  </div>
                ))}
              </dl>
              <a href={`tel:${company.tel}`} className="rv mt-9 inline-flex h-[52px] items-center gap-2 border border-ink px-6 text-[16px] font-semibold text-ink hover:bg-ink hover:text-white transition-colors tnum">
                <Icon name="phone" size={18} />
                대표 상담 {company.phone}
              </a>
            </div>
            <div className="rv relative lg:col-span-6 aspect-[5/4] overflow-hidden bg-surface lg:-mr-10 xl:mr-0">
              <Image src="/images/about.jpg" alt="나무 프레임 유리 칸막이로 나눈 사무 공간" fill sizes="(min-width: 960px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>
        </section>

        {/* 시공 분야 */}
        <section id="services" className="section bg-surface">
          <div className={wrap}>
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <SectionHead label="시공분야" title="칸막이부터 마감 공사까지" />
              <a href="#quote" className="rv inline-flex items-center gap-2 text-[16px] font-semibold text-primary hover:underline underline-offset-4">
                분야별 견적 문의
                <Icon name="arrow-right" size={17} />
              </a>
            </div>

            <ul className="mt-12 grid gap-x-5 gap-y-10 sm:grid-cols-2">
              {mainServices.map((s) => {
                const count = works.find((w) => w.id === s.work)?.photos.length ?? 0;
                return (
                  <li key={s.name} className="rv">
                    <a href={`#works-${s.work}`} className="group block">
                      <div className="relative aspect-[16/10] overflow-hidden bg-line">
                        <Image src={s.cover} alt={`${s.name} 시공 현장`} fill sizes="(min-width: 560px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                      </div>
                      <div className="mt-4 flex items-center justify-between gap-4">
                        <h3 className="text-[21px] md:text-[24px] font-bold tracking-[-0.02em] text-ink">{s.name}</h3>
                        <span className="inline-flex items-center gap-1.5 text-[15px] font-medium text-sub group-hover:text-primary">
                          <span className="tnum">시공사진 {count}장</span>
                          <Icon name="arrow-right" size={16} />
                        </span>
                      </div>
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="rv mt-16 grid gap-6 lg:grid-cols-[220px_1fr] lg:gap-10 border-t border-ink pt-8">
              <h3 className="text-[19px] font-bold text-ink">그 밖에 맡는 공사</h3>
              <ul className="grid sm:grid-cols-2 lg:grid-cols-5 border-l border-line">
                {otherServices.map((s) => (
                  <li key={s} className="border-r border-b border-line lg:border-b-0 px-5 py-4 lg:py-1 text-[16px] md:text-[17px] font-semibold text-ink first:border-l-0 sm:first:border-l-0">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 시공사진 */}
        <section id="works" className="section">
          <div className={wrap}>
            <SectionHead label="시공사진" title="직접 시공한 현장 사진입니다" />
            <Works />
          </div>
        </section>

        {/* 공지사항 */}
        <section id="notice" className="pb-[115px] max-md:pb-20">
          <div className={wrap}>
            <SectionHead label="공지사항" title="알려드립니다" />
            <ul className="rv mt-10 border-t border-ink">
              {notices.map((n) => (
                <li key={n.no} className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 border-b border-line py-5 md:grid-cols-[64px_1fr_100px_110px]">
                  <span className="hidden md:block text-[15px] text-sub tnum">{n.no}</span>
                  <p className="text-[16px] md:text-[17px] font-semibold text-ink">{n.title}</p>
                  <span className="hidden md:block text-[15px] text-sub">{n.writer}</span>
                  <span className="text-[14px] md:text-[15px] text-sub tnum md:text-right">{n.date}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 견적문의 */}
        <section id="quote" className="section bg-ink text-white">
          <div className={`${wrap} grid gap-14 lg:grid-cols-12 lg:gap-16`}>
            <div className="lg:col-span-5">
              <SectionHead label="견적문의" title="시공할 공간을 알려 주세요" light />
              <p className="rv mt-6 max-w-[440px] text-[16px] md:text-[17px] leading-[1.8] text-white/75">
                시공주소와 원하시는 칸막이 종류를 남겨 주시면 확인 후 연락드립니다. 급하시면 전화가 가장 확실합니다.
              </p>
              <div className="rv mt-10 border-t border-white/15 pt-8">
                <p className="text-[14px] font-semibold text-white/60">대표 상담전화</p>
                <a href={`tel:${company.tel}`} className="mt-2 inline-flex items-center gap-3 text-[34px] md:text-[44px] font-bold tracking-[-0.02em] text-white hover:text-accent tnum">
                  <Icon name="phone" size={30} className="text-accent" />
                  {company.phone}
                </a>
                <p className="mt-4 text-[14px] font-semibold text-white/60">{company.branch.name}</p>
                <a href={`tel:${company.branch.tel}`} className="mt-1 inline-flex items-center text-[24px] md:text-[28px] font-bold tracking-[-0.02em] text-white hover:text-accent tnum">
                  {company.branch.phone}
                </a>
                <p className="mt-6 flex items-start gap-2.5 text-[15px] leading-[1.7] text-white/70">
                  <Icon name="wallet" size={18} className="mt-1 text-accent" />
                  <span>
                    무통장입금 <span className="tnum text-white">{company.bank}</span>
                    <br />
                    예금주 {company.bankHolder}
                  </span>
                </p>
              </div>
            </div>
            <div className="rv lg:col-span-7">
              <QuoteForm />
            </div>
          </div>
        </section>

        {/* 오시는 길 */}
        <section id="location" className="section">
          <div className={`${wrap} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
            <div className="lg:col-span-5">
              <SectionHead label="오시는 길" title="의정부 오목로에 있습니다" />
              <dl className="rv mt-10 border-t border-ink">
                <div className="grid grid-cols-[88px_1fr] gap-4 border-b border-line py-5">
                  <dt className="text-[15px] font-semibold text-sub">주소</dt>
                  <dd className="text-[17px] font-semibold leading-[1.6] text-ink">{company.address}</dd>
                </div>
                <div className="grid grid-cols-[88px_1fr] gap-4 border-b border-line py-5">
                  <dt className="text-[15px] font-semibold text-sub">전화</dt>
                  <dd className="flex flex-col gap-1.5">
                    <a href={`tel:${company.tel}`} className="text-[17px] font-semibold text-ink hover:text-primary tnum">
                      {company.phone}
                    </a>
                    <a href={`tel:${company.branch.tel}`} className="text-[17px] font-semibold text-ink hover:text-primary tnum">
                      <span className="mr-2 text-[15px] font-medium text-sub">{company.branch.name}</span>
                      {company.branch.phone}
                    </a>
                  </dd>
                </div>
                <div className="grid grid-cols-[88px_1fr] gap-4 border-b border-line py-5">
                  <dt className="text-[15px] font-semibold text-sub">대표</dt>
                  <dd className="text-[17px] font-semibold text-ink">{company.ceo}</dd>
                </div>
              </dl>
              <div className="rv mt-8 flex flex-wrap gap-2">
                <a href={`https://map.naver.com/p/search/${mapQuery}`} target="_blank" rel="noopener" className="inline-flex h-[52px] items-center gap-2 bg-primary px-5 text-[16px] font-semibold text-white hover:bg-primary-hover transition-colors">
                  <Icon name="map-pin" size={18} />
                  네이버 지도
                </a>
                <a href={`https://map.kakao.com/?q=${mapQuery}`} target="_blank" rel="noopener" className="inline-flex h-[52px] items-center gap-2 border border-ink px-5 text-[16px] font-semibold text-ink hover:bg-ink hover:text-white transition-colors">
                  카카오맵
                </a>
              </div>
            </div>
            <div className="rv lg:col-span-7 relative min-h-[320px] md:min-h-[440px] bg-surface border border-line">
              <iframe
                title="제이피 디자인 위치 지도"
                src={`https://maps.google.com/maps?q=${mapQuery}&hl=ko&z=16&output=embed`}
                className="absolute inset-0 h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileBar />
      <Reveal />
    </>
  );
}
