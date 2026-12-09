"use client";
import { useState } from "react";
import Icon from "./Icon";
import { company } from "@/lib/site";

declare global {
  interface Window {
    daum?: { Postcode: new (o: { oncomplete: (d: { zonecode: string; roadAddress: string; jibunAddress: string }) => void }) => { open: () => void } };
  }
}

const POSTCODE_SRC = "https://t1.daumcdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js";

function loadPostcode(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.daum?.Postcode) return resolve();
    const s = document.createElement("script");
    s.src = POSTCODE_SRC;
    s.onload = () => resolve();
    s.onerror = () => reject();
    document.head.appendChild(s);
  });
}

const field = "w-full h-[52px] bg-white/[0.06] border border-white/20 px-4 text-[16px] text-white placeholder:text-white/40 focus:outline-none focus:border-accent";
const labelCls = "block text-[14px] font-semibold text-white/80 mb-2";

export default function QuoteForm() {
  const [zip, setZip] = useState("");
  const [addr, setAddr] = useState("");
  const [agree, setAgree] = useState<"" | "yes" | "no">("");
  const [showTerms, setShowTerms] = useState(false);
  const [error, setError] = useState("");
  const [pcText, setPcText] = useState("");
  const [copied, setCopied] = useState(false);

  const findZip = async () => {
    try {
      await loadPostcode();
      new window.daum!.Postcode({
        oncomplete: (d) => {
          setZip(d.zonecode);
          setAddr(d.roadAddress || d.jibunAddress);
        },
      }).open();
    } catch {
      setError("우편번호 검색을 불러오지 못했습니다. 주소를 직접 입력해 주세요.");
    }
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) || "").trim();
    if (!v("name")) return setError("이름을 입력해 주세요.");
    if (v("phone").replace(/\D/g, "").length < 9) return setError("연락처를 정확히 입력해 주세요.");
    if (agree !== "yes") return setError("개인정보 수집·이용에 동의해 주셔야 문의를 보낼 수 있습니다.");
    setError("");

    const place = [zip && `(${zip})`, addr, v("addr2")].filter(Boolean).join(" ");
    const lines = [
      "[제이피 디자인 견적문의]",
      `이름: ${v("name")}`,
      `연락처: ${v("phone")}`,
      v("email") && `이메일: ${v("email")}`,
      place && `시공주소: ${place}`,
      v("subject") && `제목: ${v("subject")}`,
      v("message") && `내용: ${v("message")}`,
    ].filter(Boolean);
    const text = lines.join("\n");

    const ua = navigator.userAgent;
    const mobile = /Android|iPhone|iPad|iPod/i.test(ua);
    if (mobile) {
      const sep = /iPhone|iPad|iPod/i.test(ua) ? "&" : "?";
      location.href = `sms:${company.tel}${sep}body=${encodeURIComponent(text)}`;
    } else {
      setPcText(text);
      setCopied(false);
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(pcText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <form onSubmit={submit} noValidate className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-5">
      <div>
        <label htmlFor="q-name" className={labelCls}>
          이름 <span className="text-accent">*</span>
        </label>
        <input id="q-name" name="name" autoComplete="name" className={field} required />
      </div>
      <div>
        <label htmlFor="q-phone" className={labelCls}>
          연락처 <span className="text-accent">*</span>
        </label>
        <input id="q-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="010-0000-0000" className={`${field} tnum`} required />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="q-email" className={labelCls}>
          이메일
        </label>
        <input id="q-email" name="email" type="email" autoComplete="email" className={field} />
      </div>
      <div className="sm:col-span-2">
        <span className={labelCls}>시공주소</span>
        <div className="flex gap-2">
          <input aria-label="우편번호" value={zip} onChange={(e) => setZip(e.target.value)} placeholder="우편번호" className={`${field} w-[130px] tnum`} />
          <button type="button" onClick={findZip} className="h-[52px] shrink-0 border border-white/40 px-4 text-[15px] font-semibold text-white hover:bg-white hover:text-ink transition-colors">
            우편번호 찾기
          </button>
        </div>
        <input aria-label="주소" value={addr} onChange={(e) => setAddr(e.target.value)} placeholder="주소" className={`${field} mt-2`} />
        <input aria-label="상세주소" name="addr2" placeholder="상세주소" className={`${field} mt-2`} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="q-subject" className={labelCls}>
          제목
        </label>
        <input id="q-subject" name="subject" placeholder="예) 사무실 유리 칸막이 견적" className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="q-message" className={labelCls}>
          내용
        </label>
        <textarea id="q-message" name="message" rows={5} placeholder="공간 크기, 원하시는 칸막이 종류, 희망 일정 등을 적어 주세요." className={`${field} h-auto py-3 leading-[1.6]`} />
      </div>
      <div className="sm:col-span-2">
        <span className={labelCls}>첨부파일</span>
        <p className="flex items-start gap-2.5 border border-dashed border-white/25 px-4 py-3.5 text-[15px] leading-[1.6] text-white/75">
          <Icon name="camera" size={19} className="mt-0.5 text-accent" />
          현장 사진이나 도면이 있으면, 문의하기를 누른 뒤 열리는 문자 창에서 사진을 함께 첨부해 보내 주세요.
        </p>
      </div>

      <fieldset className="sm:col-span-2 border-t border-white/15 pt-5">
        <legend className="sr-only">개인정보 수집·이용 동의</legend>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px] text-white/85">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input type="radio" name="agree" checked={agree === "yes"} onChange={() => setAgree("yes")} className="h-[18px] w-[18px] accent-[#C9B48A]" />
            개인정보 수집·이용에 동의합니다
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input type="radio" name="agree" checked={agree === "no"} onChange={() => setAgree("no")} className="h-[18px] w-[18px] accent-[#C9B48A]" />
            동의하지 않습니다
          </label>
          <button type="button" onClick={() => setShowTerms((s) => !s)} aria-expanded={showTerms} className="text-[14px] text-white/60 underline underline-offset-4 hover:text-white">
            약관 자세히보기
          </button>
        </div>
        {showTerms && (
          <dl className="mt-4 grid grid-cols-[96px_1fr] gap-y-2 bg-white/[0.05] px-4 py-4 text-[14px] leading-[1.6] text-white/75">
            <dt className="text-white/50">수집 항목</dt>
            <dd>이름, 연락처, 이메일, 시공주소, 제목, 내용, 첨부파일</dd>
            <dt className="text-white/50">이용 목적</dt>
            <dd>견적 상담 회신, 서비스 제공에 관한 계약 이행 및 요금정산</dd>
            <dt className="text-white/50">보유 기간</dt>
            <dd>수집·이용 목적이 달성되면 지체 없이 파기</dd>
          </dl>
        )}
      </fieldset>

      {error && (
        <p role="alert" className="sm:col-span-2 text-[15px] font-medium text-[#F3C9A6]">
          {error}
        </p>
      )}

      <div className="sm:col-span-2">
        <button type="submit" className="inline-flex h-14 w-full sm:w-auto items-center justify-center gap-2 bg-accent px-8 text-[17px] font-bold text-ink hover:bg-[#d6c39c] transition-colors">
          문의하기
          <Icon name="arrow-right" size={19} />
        </button>
        <p className="mt-3 text-[13px] leading-[1.6] text-white/55">휴대폰에서는 작성한 내용이 담긴 문자 창이 열립니다. 전송 버튼을 눌러야 접수됩니다.</p>
      </div>

      {pcText && (
        <div className="sm:col-span-2 border border-accent/60 bg-white/[0.04] p-5">
          <p className="text-[15px] font-semibold text-white">PC에서는 문자가 바로 열리지 않습니다.</p>
          <p className="mt-1 text-[14px] leading-[1.6] text-white/70">
            아래 내용을 복사해 <span className="tnum">{company.phone}</span>로 문자를 보내시거나, 전화로 문의해 주세요.
          </p>
          <pre className="mt-4 whitespace-pre-wrap break-words bg-black/30 p-4 font-sans text-[14px] leading-[1.7] text-white/85">{pcText}</pre>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={copy} className="inline-flex h-11 items-center gap-2 border border-white/40 px-4 text-[15px] font-semibold text-white hover:bg-white hover:text-ink transition-colors">
              <Icon name="copy" size={17} />
              {copied ? "복사했습니다" : "내용 복사"}
            </button>
            <a href={`tel:${company.tel}`} className="inline-flex h-11 items-center gap-2 bg-white px-4 text-[15px] font-semibold text-ink tnum">
              <Icon name="phone" size={17} />
              {company.phone}
            </a>
          </div>
        </div>
      )}
    </form>
  );
}
