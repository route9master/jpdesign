export const SITE_URL = "https://jpdesign.vercel.app";

export const company = {
  name: "제이피 디자인",
  ceo: "박진호",
  phone: "010-8227-2447",
  tel: "01082272447",
  address: "경기 의정부시 오목로 150, 203동 1701호",
  bizNo: "719-08-01486",
  bank: "신한은행 110-182-918177",
  bankHolder: "박진호",
  branch: { name: "포항지점", phone: "054-248-0097", tel: "0542480097" },
};

export const nav = [
  { href: "#about", label: "회사소개" },
  { href: "#services", label: "시공분야" },
  { href: "#works", label: "시공사진" },
  { href: "#notice", label: "공지사항" },
  { href: "#location", label: "오시는 길" },
];

type Photo = { src: string; w: number; h: number };

function photos(dir: string, count: number, sizes: Record<number, [number, number]> = {}): Photo[] {
  return Array.from({ length: count }, (_, i) => {
    const n = i + 1;
    const [w, h] = sizes[n] ?? [1600, 1200];
    return { src: `/images/works/${dir}/${String(n).padStart(2, "0")}.jpg`, w, h };
  });
}

export type Work = {
  id: string;
  title: string;
  date: string;
  note?: string;
  photos: Photo[];
};

/** 기존 jpdesign.kr 시공사진 게시판 5건 (제목·날짜·설명은 원본 그대로) */
export const works: Work[] = [
  {
    id: "panel",
    title: "샌드위치 판넬",
    date: "",
    note: "공장, 창고, 사무실 등에 주로 설치",
    photos: photos("panel", 10, { 6: [900, 1200] }),
  },
  { id: "sgp", title: "SGP 칸막이", date: "2022.06.28", photos: photos("sgp", 3, { 2: [900, 1200] }) },
  { id: "wrapping", title: "래핑 칸막이", date: "2022.06.21", photos: photos("wrapping", 9) },
  {
    id: "glass",
    title: "홈바 및 유리 칸막이",
    date: "2022.06.21",
    photos: photos("glass", 7, { 3: [1600, 800], 4: [1600, 800], 5: [1600, 800] }),
  },
  { id: "gypsum", title: "스터드(석고)칸막이", date: "2022.06.21", photos: photos("gypsum", 13, { 9: [900, 1200] }) },
];

/** 시공 분야 9개 (기존 사이트 순서 그대로). 앞의 칸막이 4개는 사진 카드, 나머지는 목록 */
export const mainServices = [
  { name: "유리 칸막이", work: "glass", cover: "/images/works/glass/02.jpg" },
  { name: "랩핑 칸막이", work: "wrapping", cover: "/images/works/wrapping/01.jpg" },
  { name: "SGP 칸막이", work: "sgp", cover: "/images/works/sgp/01.jpg" },
  { name: "석고 칸막이", work: "gypsum", cover: "/images/works/gypsum/03.jpg" },
];

export const otherServices = [
  "철거 및 A/S",
  "인테리어 및 리모델링",
  "사무실·학원 칸막이",
  "옥상방수 및 페인트",
  "전기 및 위생공사",
];

export const notices = [{ no: 1, title: "대영칸막이 홈페이지가 새롭게 개편되었습니다", writer: "관리자", date: "2022.06.13" }];
