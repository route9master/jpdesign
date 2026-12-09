# 제이피 디자인 홈페이지

Next.js 14 · TypeScript · Tailwind CSS · Pretendard

## 처음 배포 (PowerShell)

```powershell
cd C:\Users\daeha\Documents\jpdesign
npm install
npm run images          # 사진 44장 받기 (시공사진 42장 jpdesign.kr + 무료 사진 2장 Unsplash)
git add -A
git commit -m "사진 추가"
gh repo create route9master/jpdesign --public --source . --push
vercel --prod
```

- `npm run images`는 사진을 `public/images`에 저장합니다. 실패한 사진이 있으면 다시 실행하면 빠진 것만 받습니다.
- 사진이 없으면 `npm run build`가 멈추고 안내 문구를 띄웁니다(`scripts/check-images.mjs`).
- 기존 jpdesign.kr 사이트를 새 사이트로 바꾸기 전에 `npm run images`를 먼저 실행해야 합니다. 시공사진을 기존 사이트에서 받아 오기 때문입니다.

## 바꿀 곳

| 내용 | 파일 |
|---|---|
| 상호·전화·주소·사업자번호·계좌 | `lib/site.ts` → `company` |
| 시공 분야, 시공사진 목록, 공지사항 | `lib/site.ts` |
| 배포 주소 (도메인 연결 후) | `lib/site.ts` → `SITE_URL` |
| 네이버·구글 사이트 인증값 | `app/layout.tsx` → `verification` |
| 개인정보처리방침 / 이용약관 | `app/privacy/page.tsx`, `app/terms/page.tsx` |

## 견적문의 방식

서버 없이 문자(SMS) 방식으로 접수합니다. 휴대폰에서 `문의하기`를 누르면 입력한 내용이 담긴 문자 창이 열리고 010-8227-2447로 보내집니다. 사진은 문자 창에서 직접 첨부합니다. PC에서는 내용을 복사해 보낼 수 있게 안내합니다.

## 사진 출처

- 시공사진 42장: 기존 jpdesign.kr 시공사진 게시판
- `hero.jpg`: Unsplash yWwob8kwOCk (Unsplash License)
- `about.jpg`: Unsplash fllxjm9v_eE (Unsplash License)
