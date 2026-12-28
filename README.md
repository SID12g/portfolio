# sid12g.dev

조성민의 포트폴리오 페이지 입니다.

<a target="_blank" href="https://sid12g.dev">
  <img src="public/images/og-image.png" />
</a>

## 기술 스택

| 역할          | 스택                                                                                                                                                                                               |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 프레임워크    | ![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=Next.js&logoColor=white)                                                                                           |
| 기본 언어     | ![typescript](https://img.shields.io/badge/typescript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)                                                                                  |
| 스타일링      | ![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)                                                                              |
| 패키지 매니저 | ![pnpm](https://img.shields.io/badge/pnpm-F69220?style=for-the-badge&logo=pnpm&logoColor=white)                                                                                                    |
| 버전 컨트롤   | ![git](https://img.shields.io/badge/git-F05032?style=for-the-badge&logo=git&logoColor=white) ![github](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=GitHub&logoColor=white) |
| 배포          | ![vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=Vercel&logoColor=white)                                                                                              |

## 프로젝트 실행

```bash
pnpm dev
```

## 스택 표기 기준

### 프로젝트 (`projects/{ko,en}/*.mdx`의 `stacks`)

- 제품의 동작을 이루는 핵심 기술만 최대 6개까지 적습니다.
- 프레임워크 → 언어 → 라이브러리 → DB·BaaS → 외부 API·하드웨어 순으로 적습니다.
- 언어는 프레임워크로 드러나지 않을 때만 적습니다. (프레임워크가 없는 프로젝트, 또는 프레임워크와 별개로 다른 언어를 쓴 부분)
- 빌드·테스트·배포 도구와 패키지 매니저(Vite, Webpack, Jest, GitHub Actions, npm 등)는 적지 않고 본문에서 설명합니다.
- 상위 프레임워크에 포함된 기술은 적지 않습니다. (Next.js나 React Native를 적으면 React는 생략)
- 이름은 공식 표기를 따르되(NativeWind, TanStack Query) `.js`가 붙는 이름은 점을 넣어 통일하고(Next.js, Nest.js), 한국어와 영어 파일의 값을 같게 유지합니다.

### 프로필 (`src/data/stacks.ts`)

- Language, Frontend, Server, Infra, Tools로 나눕니다.
- 언어·프레임워크·DB는 두 개 이상의 프로젝트에서 실제로 사용한 것만 적습니다.
- 프로젝트 스택에서 제외하는 빌드·배포·협업 도구는 Infra와 Tools에 적습니다.
- 외부 API는 적지 않습니다.
