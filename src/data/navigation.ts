import type { ExploreItem, NavItem, SearchRoute } from "@/types/navigation";

export const gnb: NavItem[] = [
  { label: "About" },
  { label: "Work" },
  { label: "Contact" },
];

export const explore: ExploreItem[] = [
  { label: "Books", hint: "도서·동화책 작업", slug: "books", tint: "#E7D8C9", status: "ready" },
  { label: "Branding", hint: "로고·브랜드 0→1", slug: "branding", tint: "#D7E3D2", status: "ready" },
  { label: "Data", hint: "데이터 기반 디벨롭", slug: "data", tint: "#CFE0E6", status: "soon" },
  { label: "Ideation", hint: "아이디어 도출", slug: "ideation", tint: "#E6D6E2", status: "soon" },
  { label: "Reviews", hint: "주변 평가·소개", slug: "reviews", tint: "#EADFC9", status: "soon" },
  { label: "Sound", hint: "음성·음악", slug: "sound", tint: "#DCDAEA", status: "soon" },
  { label: "Character", hint: "캐릭터 작업", slug: "character", tint: "#E9DCD2", status: "soon" },
  { label: "Motion", hint: "숏츠·영상", slug: "motion", tint: "#D4E3DB", status: "soon" },
  { label: "Code", hint: "코드까지", slug: "code", tint: "#E5DAC5", status: "soon" },
  { label: "Promotion", hint: "프로모션·캠페인", slug: "promotion", tint: "#D8DFEA", status: "soon" },
  { label: "Figma", hint: "피그마 파일/프로토타입 링크", slug: "figma", tint: "#E3DCE8", status: "soon" },
];

export const searchRoutes: SearchRoute[] = [
  { menu: "Books", keywords: ["출판", "책", "도서", "동화", "북", "book", "editorial"] },
  { menu: "Branding", keywords: ["브랜드", "브랜딩", "로고", "아이덴티티", "brand", "logo", "identity"] },
  { menu: "Data", keywords: ["데이터", "정량", "지표", "분석", "data"] },
  { menu: "Ideation", keywords: ["아이디어", "발상", "idea", "ideation"] },
  { menu: "Reviews", keywords: ["후기", "평가", "추천사", "review"] },
  { menu: "Sound", keywords: ["음성", "음악", "사운드", "sound", "voice", "music"] },
  { menu: "Character", keywords: ["캐릭터", "큐피", "character"] },
  { menu: "Motion", keywords: ["영상", "숏츠", "모션", "비디오", "motion", "video"] },
  { menu: "Code", keywords: ["코드", "개발", "프론트", "code", "dev"] },
  { menu: "Promotion", keywords: ["프로모션", "캠페인", "promotion", "campaign"] },
  { menu: "About", keywords: ["소개", "이력", "자기소개", "about", "resume", "나에"] },
];
