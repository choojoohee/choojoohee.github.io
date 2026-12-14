# Choojoohee

Product Designer 포트폴리오. 메인에서 질문하면 작업 화면이 열립니다.

```bash
npm run dev
```

[http://localhost:3000](http://localhost:3000)

## 구조

- `public/images` 프로젝트·프로필·공통 이미지, `public/videos` 영상, `public/fonts` 로컬 폰트
- `src/app` 페이지. `/` 메인, `/about` 소개, `/projects` 목록, `/projects/[slug]` 상세, `/api/search` 검색 인덱스
- `src/components` `ui` 버튼·카드·패널, `layout` GNB·푸터, `sections` 메인 섹션, `motion` 인트로
- `src/features` 검색 매칭과 프로젝트 필터
- `src/content/projects` 작업 상세, `src/data` 목록·메뉴·프로필
- `src/styles` 토큰과 애니메이션

GitHub Pages용으로 `next build`는 정적 파일을 만듭니다. 검색 API는 요청을 읽지 않는 GET JSON입니다.
