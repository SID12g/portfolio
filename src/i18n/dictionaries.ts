import type { Locale } from "./config";

export interface IntroSegment {
  text: string;
  bold?: boolean;
  href?: string;
}

export const dictionaries = {
  ko: {
    // 검색 결과와 링크 미리보기(Open Graph)에 쓰는 홈 제목·설명
    home: {
      title: "sid12g • 조성민",
      description:
        "안녕하세요, 프로덕트 엔지니어 조성민입니다. React와 Next.js를 중심으로 사용자의 경험을 설계하고 프로덕트를 만듭니다.",
    },
    sections: {
      intro: "인트로",
      education: "학력",
      activities: "활동",
      certifications: "자격증",
      stack: "스택",
      contributions: "기여",
      links: "링크",
      projects: "프로젝트",
    },
    // 이력서·포트폴리오 공통
    document: {
      name: "조성민 (Sungmin Cho)",
      role: "Product Engineer",
      print: "PDF 저장",
      home: "홈으로",
    },
    // title은 인쇄 시 PDF 기본 파일 이름으로도 쓰임
    resume: {
      title: "조성민 이력서",
      description:
        "프로덕트 엔지니어 조성민의 이력서입니다. 학력, 활동, 자격증, 기술 스택, 오픈소스 기여와 프로젝트를 정리했습니다.",
    },
    portfolio: {
      title: "조성민 포트폴리오",
      description:
        "프로덕트 엔지니어 조성민의 포트폴리오입니다. 대표 프로젝트의 문제와 구성, 결과를 슬라이드로 소개합니다.",
      greeting: ["안녕하세요", "프로덕트 엔지니어 조성민입니다"],
      closing: [
        "저의 포트폴리오를 검토해주셔서 감사합니다.",
        "오늘도 좋은 하루 되세요.",
      ],
      projects: "프로젝트",
      otherProjects: "그 외 프로젝트",
      // 아래쪽에 문서 이름과 함께 표시하는 현재 위치
      about: "소개",
      background: "이력",
      contents: "목차",
      project: "프로젝트",
      contact: "연락처",
      info: "정보",
      details: "자세히",
      role: "역할",
      problem: "문제",
      flow: "구성",
      work: "한 일",
      result: "결과",
      learned: "배운 점",
    },
    education: {
      current: "재학 중",
    },
    activities: {
      current: "활동 중",
    },
    intro: {
      paragraphs: [
        [
          { text: "안녕하세요, " },
          { text: "프로덕트 엔지니어 " },
          { text: "조성민", bold: true },
          { text: "입니다." },
        ],
        [
          {
            text: "고등학생 때부터 웹 개발에 관심을 가지며 배우기 시작했고, 현재는 ",
          },
          { text: "React", bold: true },
          { text: "와 " },
          { text: "Next.js", bold: true },
          {
            text: " 등의 웹 개발 프레임워크를 중심으로 프로덕트를 개발하고 있습니다. ",
          },
          { text: "React Native", bold: true },
          { text: ", " },
          { text: "Expo", bold: true },
          { text: " 등 앱 기술에도 관심을 가지고 있습니다." },
        ],
        [
          {
            text: "한국디지털미디어고등학교 웹프로그래밍과를 졸업해 현재 서울시립대학교 통계학과에 재학하며 컴퓨터과학부를 복수전공하고 있습니다. 통계학으로는 데이터를 읽고 해석하는 관점을, 컴퓨터과학으로는 그동안 프로젝트로 부딪히며 익힌 개발을 이론부터 단단히 다지고 있습니다. ",
          },
          { text: "개발과 통계학이 만나는 지점", bold: true },
          { text: "에서 무엇을 만들 수 있을지 계속 고민하고 있습니다." },
        ],
        [
          {
            text: "화면을 만드는 일은 결국 사용자의 경험을 설계하는 일",
            bold: true,
          },
          {
            text: "이라고 생각합니다. 그래서 고등학생 때부터 Figma를 학습하며 디자인을 함께 익혔고, 그 시각을 넓혀가고 있습니다. ",
          },
          {
            text: "Figma로 책을 만들어 본 경험",
            bold: true,
            href: "https://blog.sid12g.dev/figma-book",
          },
          { text: "도 있습니다." },
        ],
        [
          { text: "동시에 " },
          {
            text: "좋은 경험은 보이는 것만으로 완성되지 않는다고 생각",
            bold: true,
          },
          {
            text: "합니다. 아무리 잘 설계된 화면이라도 첫 화면이 늦게 뜨거나 입력에 반응이 느리면 사용자는 그 설계를 경험하기 전에 떠납니다. 그래서 렌더링 방식과 번들 크기, 불필요한 리렌더를 함께 신경 쓰며, 측정할 수 있는 지표로 개선을 확인하려 합니다.",
          },
        ],
        [
          {
            text: "여러 프로젝트에서 개발뿐 아니라 기획과 디자인까지 함께 맡아왔습니다. 덕분에 ",
          },
          {
            text: "프로덕트를 한쪽 면이 아니라 전체로 바라보는 시선",
            bold: true,
          },
          { text: "을 갖게 되었습니다." },
        ],
      ] satisfies IntroSegment[][],
    },
    notFound: {
      title: "페이지를 찾을 수 없습니다",
      description: "요청하신 페이지가 존재하지 않거나 이동되었습니다.",
      button: "홈으로 이동",
      countdown: (seconds: number) => `${seconds}초 후 홈으로 이동합니다`,
    },
    mediaPreview: {
      previous: "이전",
      next: "다음",
      copied: "복사됨",
      copyLink: "링크 복사",
      download: "다운로드",
      openNewTab: "새 탭에서 열기",
      close: "닫기",
      pdf: "PDF",
      link: "링크",
    },
    projectsPage: {
      metaDescription: (count: number) =>
        `프로덕트 엔지니어 조성민이 만든 프로젝트 ${count}개를 소개합니다.`,
      title: "프로젝트",
      summary: "기획부터 디자인, 개발까지 직접 만든 것들입니다.",
      all: "전체",
      assets: "자료",
      team: "팀",
      year: "연도",
      link: "링크",
      stack: "스택",
    },
    footer: {
      languageName: "한국어",
    },
  },
  en: {
    home: {
      title: "sid12g • Sungmin Cho",
      description:
        "Hi, I'm Sungmin Cho, a product engineer. I design user experiences and build products, mainly with React and Next.js.",
    },
    sections: {
      intro: "Intro",
      education: "Education",
      activities: "Activities",
      certifications: "Certifications",
      stack: "Stack",
      contributions: "Contributions",
      links: "Links",
      projects: "Projects",
    },
    document: {
      name: "Sungmin Cho (조성민)",
      role: "Product Engineer",
      print: "Save PDF",
      home: "Home",
    },
    resume: {
      title: "Sungmin Cho Resume",
      description:
        "Resume of Sungmin Cho, a product engineer: education, activities, certifications, tech stack, open-source contributions, and projects.",
    },
    portfolio: {
      title: "Sungmin Cho Portfolio",
      description:
        "Portfolio of Sungmin Cho, a product engineer, presenting the problem, approach, and results of featured projects as slides.",
      greeting: ["Hello, I'm Sungmin Cho,", "a product engineer"],
      closing: [
        "Thank you for reviewing my portfolio.",
        "Have a great day.",
      ],
      projects: "Projects",
      otherProjects: "Other projects",
      about: "About",
      background: "Background",
      contents: "Contents",
      project: "Project",
      contact: "Contact",
      info: "Info",
      details: "Details",
      role: "Role",
      problem: "Problem",
      flow: "How it works",
      work: "What I did",
      result: "Result",
      learned: "What I learned",
    },
    education: {
      current: "Present",
    },
    activities: {
      current: "Present",
    },
    intro: {
      paragraphs: [
        [
          { text: "Hello, I'm " },
          { text: "Sungmin Cho", bold: true },
          { text: ", a product engineer." },
        ],
        [
          {
            text: "I first got interested in web development in high school, and I now build products mainly with ",
          },
          { text: "React", bold: true },
          { text: " and " },
          { text: "Next.js", bold: true },
          { text: ". I'm also interested in app development with " },
          { text: "React Native", bold: true },
          { text: " and " },
          { text: "Expo", bold: true },
          { text: "." },
        ],
        [
          {
            text: "I graduated from Korea Digital Media High School, where I majored in Web Programming, and I'm now studying Statistics at the University of Seoul with a double major in Computer Science. Statistics teaches me to read and interpret data, while Computer Science gives a solid theoretical foundation to the development I first learned hands-on through projects. I keep exploring what can be built at ",
          },
          {
            text: "the intersection of development and statistics",
            bold: true,
          },
          { text: "." },
        ],
        [
          { text: "I believe " },
          {
            text: "building a screen is ultimately about designing the user's experience",
            bold: true,
          },
          {
            text: ". That's why I've been learning Figma alongside development since high school. I even ",
          },
          {
            text: "designed a book in Figma",
            bold: true,
            href: "https://blog.sid12g.dev/figma-book",
          },
          { text: "." },
        ],
        [
          { text: "At the same time, I don't think " },
          {
            text: "a good experience is complete just because it looks good",
            bold: true,
          },
          {
            text: ". However well a screen is designed, if the first paint is slow or input feels laggy, users leave before they ever experience that design. So I pay close attention to rendering strategy, bundle size, and unnecessary re-renders, and verify improvements with metrics.",
          },
        ],
        [
          {
            text: "Across many projects I've handled not only development but also product planning and design. That's taught me to ",
          },
          {
            text: "look at a product as a whole, not just one part of it",
            bold: true,
          },
          { text: "." },
        ],
      ] satisfies IntroSegment[][],
    },
    notFound: {
      title: "Page not found",
      description: "The page you requested doesn't exist or has been moved.",
      button: "Go Home",
      countdown: (seconds: number) => `Redirecting to home in ${seconds}s`,
    },
    mediaPreview: {
      previous: "Previous",
      next: "Next",
      copied: "Copied",
      copyLink: "Copy Link",
      download: "Download",
      openNewTab: "Open in New Tab",
      close: "Close",
      pdf: "PDF",
      link: "Link",
    },
    projectsPage: {
      metaDescription: (count: number) =>
        `${count} projects built by Sungmin Cho, a product engineer.`,
      title: "Projects",
      summary: "Things I've built, from planning and design to development.",
      all: "All",
      assets: "Assets",
      team: "Team",
      year: "Year",
      link: "Link",
      stack: "Stack",
    },
    footer: {
      languageName: "English",
    },
  },
} satisfies Record<Locale, unknown>;

export function getDictionary(lang: Locale) {
  return dictionaries[lang];
}
