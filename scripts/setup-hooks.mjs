// npm install 때 자동 실행 — 이 저장소의 git 훅 폴더를 .githooks 로 지정한다.
// (.githooks/commit-msg 가 macOS는 "집 : ", Windows는 "회사 : "로 커밋 접두어를 맞춘다)
// git이 없거나 .git 폴더가 없는 곳(Vercel 빌드 등)에서는 조용히 넘어간다.
import { execSync } from "node:child_process";
import { existsSync } from "node:fs";

if (existsSync(".git")) {
  try {
    execSync("git config core.hooksPath .githooks", { stdio: "ignore" });
  } catch {
    // git 미설치 등 — 무시
  }
}
