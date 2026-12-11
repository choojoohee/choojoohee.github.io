import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages(정적 호스팅)용 설정 — 정적 HTML export
  output: "export",
  // 정적 export에서는 next/image 최적화 서버가 없으므로 비활성
  images: { unoptimized: true },
  // choojoohee.github.io 는 루트(/)에서 서빙되므로 basePath 불필요
  trailingSlash: true,
};

export default nextConfig;
