import type { Book } from "@/types/project";

const pages = (key: string, spreads: number) =>
  Array.from({ length: spreads }, (_, i) => [`/projects/homilbooks/pages/${key}-${i + 1}L.jpg`, `/projects/homilbooks/pages/${key}-${i + 1}R.jpg`]).flat();

const homil = {
  publisher: "호밀밭",
  publisherUrl: "https://homilbooks.com/",
} as const;

/** 책장 순서 = 화면 순서. 가운데 정면 책(front) 하나를 두고 양옆으로 책등이 꽂힌다. 표지 이미지가 있는 책만 둔다. */
export const books: Book[] = [
  { id: "b4", title: "스토리북", author: "추주희", year: "2023", ...homil, desc: "금박 원형 그래픽을 전면에 둔 스토리북 표지. (설명 자리)", spine: "#EDEDED", ink: "#2a2a2a", w: 40, h: 452, cover: "/projects/homilbooks/shelf/storybook-cover.jpg", pages: pages("storybook", 6), pageAspect: 796 / 1134, tilt: -7 },
  { id: "b1", title: "못생긴 여자의 역사", author: "클로딘 사게르 지음 · 김미진 옮김", year: "2021", ...homil, desc: "프랑스 학술서를 번역한 저서 '못생긴 여자의 역사' 표지 리디자인. (설명 자리)", spine: "#2a2324", ink: "#f2f2f2", w: 44, h: 470, tilt: 0, cover: "/projects/homilbooks/shelf/ugly-cover.jpg", spineImg: "/projects/homilbooks/shelf/ugly-spine.jpg", detailUrl: "https://product.kyobobook.co.kr/detail/S000001637604", pages: pages("ugly", 3), pageAspect: 436 / 774 },
  { id: "b15", title: "옛이야기 밥", author: "추주희", year: "2023", ...homil, desc: "모눈 위 손그림 일러스트로 꾸민 그림책 표지. (설명 자리)", spine: "#E9EEF5", ink: "#2a2a2a", w: 34, h: 414, cover: "/projects/homilbooks/shelf/yetiyagi-cover.jpg" },
  { id: "f1", title: "별비가 쏟아지던 날", author: "글과 그림 추주희", year: "연도 자리", publisher: "출판사 자리", desc: "엄마를 떠나보낸 날의 기억을 무지개 언덕과 별비로 그린 그림책. (설명 자리)", spine: "#ffffff", ink: "#2a2a2a", w: 440, h: 440, front: true, cover: "/projects/fairytale/0_f.jpg", spineImg: "/projects/fairytale/0_s.jpg", detailUrl: "https://airbridge.tumblbug.com/nfgipdo" },
  { id: "b2", title: "여행의 재료들", author: "오성은", year: "2017", ...homil, desc: "2017 NEW BOOK 프로젝트 선정작. 표지·책등 디자인. (설명 자리)", spine: "#F2C81C", ink: "#2a2a2a", w: 32, h: 430, series: "newbook", cover: "/projects/homilbooks/shelf/travel-cover.jpg", spineImg: "/projects/homilbooks/shelf/travel-spine.jpg", detailUrl: "https://product.kyobobook.co.kr/detail/S000001637590" },
  { id: "b5", title: "조선의 비전무예 호패술", author: "도기현", year: "2017", ...homil, desc: "2017 NEW BOOK 프로젝트 선정작. 표지·책등 디자인. (설명 자리)", spine: "#9B2335", ink: "#fff", w: 33, h: 446, series: "newbook", cover: "/projects/homilbooks/shelf/hopae-cover.jpg", spineImg: "/projects/homilbooks/shelf/hopae-spine.jpg", detailUrl: "https://product.kyobobook.co.kr/detail/S000001637589" },
  { id: "b8", title: "일생에 한 번은 히말라야를 걸어라", author: "신한범", year: "2017", ...homil, desc: "2017 NEW BOOK 프로젝트 선정작. 표지·책등 디자인. (설명 자리)", spine: "#E57FA8", ink: "#2a2a2a", w: 32, h: 420, series: "newbook", cover: "/projects/homilbooks/shelf/himalaya-cover.jpg", spineImg: "/projects/homilbooks/shelf/himalaya-spine.jpg", detailUrl: "https://product.kyobobook.co.kr/detail/S000001637588" },
  { id: "b10", title: "구십 세 청춘!", author: "정영애", year: "2017", ...homil, desc: "2017 NEW BOOK 프로젝트 선정작. 표지·책등 디자인. (설명 자리)", spine: "#CFDD3A", ink: "#2a2a2a", w: 33, h: 438, series: "newbook", cover: "/projects/homilbooks/shelf/ninety-cover.jpg", spineImg: "/projects/homilbooks/shelf/ninety-spine.jpg" },
  { id: "b16", title: "간 큰 부산할매, 렌터카로 유럽을 누비다", author: "금유진 글 · 문육자 사진", year: "2017", ...homil, desc: "2017 NEW BOOK 프로젝트 선정작. 표지·책등 디자인. (설명 자리)", spine: "#F3E3A8", ink: "#2a2a2a", w: 32, h: 428, series: "newbook", cover: "/projects/homilbooks/shelf/busan-cover.jpg", spineImg: "/projects/homilbooks/shelf/busan-spine.jpg", detailUrl: "https://product.kyobobook.co.kr/detail/S000001637591", tilt: 6 },
];
