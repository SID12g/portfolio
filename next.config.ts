import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  experimental: {
    globalNotFound: true,
  },
  // 이력서·포트폴리오 PDF 생성 함수에 서버리스용 Chromium 바이너리를 포함 (경로를 동적으로 읽어 자동 추적되지 않음)
  outputFileTracingIncludes: {
    "/*/resume/pdf": ["./node_modules/@sparticuz/chromium/bin/**/*"],
    "/*/portfolio/pdf": ["./node_modules/@sparticuz/chromium/bin/**/*"],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
        pathname: "/u/**",
      },
    ],
  },
};

export default nextConfig;
