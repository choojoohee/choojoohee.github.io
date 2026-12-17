// 자체 검색용 미리 작성 답변 (OpenAI 없이, 키워드 매칭으로 응답)
// 톤은 knowledge/persona.md 기준 — 1인칭, 위트, 간결.

export type Answer = {
  id: string;
  keywords: string[];
  text: string;
  projects?: string[]; // src/data/projects.json 의 id
  menu?: string; // 관련 Explore 메뉴 (작업 UI 열기)
};

export const ANSWERS: Answer[] = [
  {
    id: "nickname",
    keywords: ["별명", "nickname", "추진력", "닉네임"],
    text: "'추진력'이요. 성에서 따온 별명인데, 실제로 QupidAI를 로고부터 프론트엔드 코드까지 0→1로 밀어붙여 만들었으니 이름값은 한 셈이죠.",
  },
  {
    id: "about",
    keywords: ["누구", "소개", "about", "자기소개", "어떤 사람", "누구세요", "본인"],
    text: "AI 서비스를 0에서 1로 만드는 프로덕트 디자이너예요. 로고·브랜딩부터 UX, 프론트엔드 코드까지 직접 만듭니다. 출판사에서 도서·동화책을 디자인하던 감각을 지금은 AI 제품의 UX로 옮기고 있어요.",
  },
  {
    id: "code",
    keywords: ["코드", "개발", "프론트", "code", "짜", "퍼블리싱", "구현"],
    text: "네, 짭니다. 이 포트폴리오도 제가 직접 코드로 만들었어요. 디자인에서 멈추지 않는 게 제 방식이라서요 — Next.js로 UI 설계부터 구현까지 합니다.",
    menu: "Code",
  },
  {
    id: "career",
    keywords: ["경력", "이력", "career", "경험", "회사", "재직", "몇 년", "연차"],
    text: "출판·편집 디자인에서 출발해 교육/커머스 UI·UX를 거쳐, 지금은 이투스 AI융합연구소에서 과장으로 AI 프로덕트를 맡고 있어요. 합산 경력은 5년 남짓이고, 지금도 현재진행형입니다.",
  },
  {
    id: "education",
    keywords: ["학력", "대학", "전공", "학교", "졸업", "미술"],
    text: "동국대학교 미술학과를 나왔어요(학점 4.3/4.5). 그림에서 시작해 편집·UX·코드까지 넓혀온 셈이죠.",
  },
  {
    id: "jungsi",
    keywords: ["정시", "pick", "qupid", "큐피", "큐피드", "jungsi"],
    text: "정시 Pick(QupidAI)은 제 대표작이에요. 아무것도 없던 상태에서 '큐피드의 화살 + 행성 고리'로 로고를 만들고, UX 설계와 프론트엔드까지 혼자 구축했어요. GA 데이터로 개선해 가입 전환의 47%를 모바일·태블릿에서 만들어냈고요.",
    projects: ["jungsi-pick", "qupid-branding"],
    menu: "Branding",
  },
  {
    id: "branding",
    keywords: ["브랜딩", "로고", "브랜드", "branding", "logo", "아이덴티티", "ci"],
    text: "브랜드는 '질문'에서 시작해요. QupidAI 로고는 큐피드의 화살(정밀한 연결)과 행성 고리(무한한 가능성)를 결합해, 리서치→키워드→스케치→그리드→컬러 순으로 완성했어요.",
    projects: ["qupid-branding"],
    menu: "Branding",
  },
  {
    id: "books",
    keywords: ["책", "도서", "동화", "출판", "editorial", "book", "그림책", "편집"],
    text: "출판사 시절엔 단행본과 그림책을 디자인했어요. 표지·내지·타이포그래피부터 삽화 방향까지 — 이야기를 구조로 엮는 감각을 거기서 길렀죠.",
    projects: ["storybook"],
    menu: "Books",
  },
  {
    id: "data",
    keywords: ["데이터", "정량", "data", "지표", "성과", "전환", "이탈"],
    text: "저는 '예쁘게'에서 끝내지 않고 숫자로 증명해요. 정시 Pick에선 GA로 이탈 지점을 찾아 개선했고, 모바일 유입 약 26%, 이벤트 페이지 사내 1위(차순위 대비 1.8배) 같은 결과를 만들었어요.",
    menu: "Data",
  },
  {
    id: "strength",
    keywords: ["강점", "잘하", "자신", "특기", "장점", "best"],
    text: "0→1이요. 브랜드·UX·프론트엔드를 한 사람이 관통해서 만들 수 있다는 것, 그리고 그걸 데이터로 검증한다는 것. 디자이너인데 코드까지 한다는 게 제 가장 큰 무기예요.",
  },
  {
    id: "contact",
    keywords: ["연락", "이메일", "contact", "메일", "연락처"],
    text: "Contact 메뉴에서 연락처를 확인하실 수 있어요. 편하게 연락 주세요!",
  },
];

export const FALLBACK: Answer = {
  id: "fallback",
  keywords: [],
  text: "그건 아직 정리해 두질 못했네요. 대신 제 작업이나 경력, 강점에 대해선 뭐든 물어보세요 — 아래 메뉴에서 바로 보셔도 좋고요.",
};
