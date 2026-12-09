// 사진 받기: npm run images  (회사 PC에서 1회 실행 → public/images 에 저장)
// 시공사진 42장은 기존 jpdesign.kr, 첫 화면·회사소개 2장은 Unsplash 무료 사진입니다.
import { readFile, writeFile, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const list = JSON.parse(await readFile(path.join(root, "scripts/images.json"), "utf8"));
const force = process.argv.includes("--force");
let ok = 0, skip = 0, fail = [];

for (const item of list) {
  const out = path.join(root, "public/images", item.file);
  try {
    if (!force && (await stat(out)).size > 20000) { skip++; continue; }
  } catch {}
  try {
    const res = await fetch(item.url, {
      headers: { "User-Agent": "Mozilla/5.0", Referer: "https://www.jpdesign.kr/" },
    });
    const type = res.headers.get("content-type") || "";
    if (!res.ok || !type.startsWith("image")) throw new Error(`${res.status} ${type}`);
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 20000) throw new Error(`파일이 너무 작음 ${buf.length}B`);
    await mkdir(path.dirname(out), { recursive: true });
    await writeFile(out, buf);
    ok++;
    console.log(`받음  ${item.file}  ${(buf.length / 1024).toFixed(0)}KB`);
  } catch (e) {
    fail.push(item.file);
    console.log(`실패  ${item.file}  ${e.message}`);
  }
}
console.log(`\n받음 ${ok} · 이미 있음 ${skip} · 실패 ${fail.length}`);
if (fail.length) {
  console.log("실패한 사진이 있습니다. 잠시 뒤 npm run images 를 다시 실행하세요.");
  process.exit(1);
}
