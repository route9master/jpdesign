// 빌드 전에 사진 44장이 모두 있는지 확인합니다. 없으면 npm run images 를 먼저 실행하세요.
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const list = JSON.parse(await readFile(path.join(root, "scripts/images.json"), "utf8"));
const missing = [];
for (const item of list) {
  try {
    if ((await stat(path.join(root, "public/images", item.file))).size < 20000) missing.push(item.file);
  } catch { missing.push(item.file); }
}
if (missing.length) {
  console.error(`\n사진 ${missing.length}장이 없습니다: ${missing.slice(0, 5).join(", ")}${missing.length > 5 ? " ..." : ""}`);
  console.error("먼저 npm run images 를 실행하고, 받은 사진을 git에 커밋하세요.\n");
  process.exit(1);
}
console.log(`사진 ${list.length}장 확인`);
