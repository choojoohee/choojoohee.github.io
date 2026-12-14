export type Project = {
  slug: string;
  title: string;
  summary: string;
  status: "ready" | "soon";
};

export type Book = {
  id: string;
  title: string;
  author: string;
  year: string;
  publisher: string;
  /** 출판사 사이트. 있으면 출판사 이름이 이 주소로 연결된다 */
  publisherUrl?: string;
  desc: string;
  spine: string;
  ink: string;
  w: number;
  h: number;
  tilt?: number;
  front?: boolean;
  /** 표지 이미지 경로 (public 기준) */
  cover?: string;
  /** 책등 이미지 경로 (public 기준) */
  spineImg?: string;
  /** 같은 값이면 책장에서 붙어서 한 세트로 둔다 */
  series?: string;
  /** 내지 이미지 — 읽는 순서대로 [1L, 1R, 2L, 2R, ...]. 있으면 표지를 눌러 전체화면으로 넘겨볼 수 있다 */
  pages?: string[];
  /** 내지 한 쪽의 가로/세로 비율 */
  pageAspect?: number;
  /** 교보문고 등 상세 페이지 */
  detailUrl?: string;
};
