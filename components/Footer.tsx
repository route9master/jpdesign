import Image from "next/image";
import { company, nav } from "@/lib/site";

export default function Footer({ home = true }: { home?: boolean }) {
  const base = home ? "" : "/";
  return (
    <footer className="bg-ink text-[#B9C3CA] pb-[88px] md:pb-0">
      <div className="mx-auto max-w-container px-5 md:px-10 py-10 md:py-12">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between border-b border-white/10 pb-6">
          <a href={`${base}#top`} className="inline-flex" aria-label="제이피 디자인 처음으로">
            <Image src="/logo-white.png" alt="제이피 디자인 JP DESIGN" width={241} height={60} className="h-[40px] w-auto" />
          </a>
          <nav aria-label="하단 메뉴" className="flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
            {nav.map((n) => (
              <a key={n.href} href={`${base}${n.href}`} className="hover:text-white">
                {n.label}
              </a>
            ))}
            <a href="/privacy" className="font-semibold text-white hover:underline">
              개인정보처리방침
            </a>
            <a href="/terms" className="hover:text-white">
              이용약관
            </a>
          </nav>
        </div>
        <p className="mt-6 text-[13px] md:text-[14px] leading-[1.9]">
          <span className="text-white">{company.name}</span>
          <span className="mx-2 text-white/25">|</span>대표 {company.ceo}
          <span className="mx-2 text-white/25">|</span><span className="whitespace-nowrap">사업자등록번호 <span className="tnum">{company.bizNo}</span></span>
          <span className="mx-2 text-white/25">|</span>
          {company.address}
          <br className="hidden md:block" />
          <span className="md:hidden mx-2 text-white/25">|</span>
          <span className="whitespace-nowrap">고객센터 <a href={`tel:${company.tel}`} className="tnum text-white">{company.phone}</a></span>
          <span className="mx-2 text-white/25">|</span>
          <span className="whitespace-nowrap">{company.branch.name} <a href={`tel:${company.branch.tel}`} className="tnum text-white">{company.branch.phone}</a></span>
          <span className="mx-2 text-white/25">|</span><span className="whitespace-nowrap">무통장입금 <span className="tnum">{company.bank}</span></span> (예금주 {company.bankHolder})
          <span className="mx-2 text-white/25">|</span>Copyright {company.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
