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

## 이력서

`/resume`(한국어)과 `/en/resume`(영어)에서 A4 이력서를 볼 수 있습니다. `PDF 저장` 버튼(또는 브라우저 인쇄)으로 링크가 그대로 동작하는 PDF를 만들 수 있으며, Chrome 기준으로 확인했습니다.

내용은 아래 데이터에서 자동으로 만들어지고, 페이지는 내용 길이에 맞춰 자동으로 나뉩니다.

| 섹션                          | 데이터                                                      |
| ----------------------------- | ----------------------------------------------------------- |
| 학력 · 활동 · 자격증 · 스택 · 기여 | `src/data/*.ts`                                          |
| 링크                          | `src/data/links.ts`                                         |
| 프로젝트                      | `projects/{ko,en}/*.mdx` (`order` 내림차순으로 모두 표시) |

프로젝트를 추가할 때 frontmatter에 `highlights`를 적으면 이력서에 항목으로 표시됩니다. 없으면 `description`이 대신 표시됩니다.

```yaml
highlights:
  - "이력서에 표시할 첫 번째 내용"
  - "두 번째 내용"
```
