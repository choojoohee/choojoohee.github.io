export interface ModalCatalogItem {
  label: string;
  hash: string;
  thumbKey: string;
  description: string;
}

export const MODAL_CATALOG: ModalCatalogItem[] = [
  { label: 'Dialog',        hash: '#dialog',        thumbKey: 'modal-dialog',  description: '모달의 기본 래퍼 컴포넌트. children · title · maxWidth로 범용 다이얼로그를 만듭니다.' },
  { label: 'Confirm',       hash: '#confirm',       thumbKey: 'modal-confirm', description: '확인·취소 액션이 있는 다이얼로그. default · point · strategy 세 variant를 지원합니다.' },
  { label: 'PDF Save',      hash: '#pdf-save',      thumbKey: 'modal-pdf',     description: 'PDF 저장 항목을 체크박스로 선택하는 모달. 최소 1개 이상 선택해야 저장 버튼이 활성화됩니다.' },
  { label: 'Point Confirm', hash: '#point-confirm', thumbKey: 'modal-point',  description: '포인트 차감 확인 모달. 보유 포인트가 충분할 때와 부족할 때 다른 UI를 보여줍니다.' },
  { label: 'Profile Form',  hash: '#profile-form',  thumbKey: 'modal-profile', description: '학생 프로필 생성/수정 모달. 아바타·이름·학년·그룹 설정을 포함합니다.' },
  { label: 'Group Form',    hash: '#group-form',    thumbKey: 'modal-group',  description: '그룹 생성/수정 다이얼로그. 그룹명 입력 폼을 제공합니다.' },
  { label: 'Score Entry',   hash: '#score-entry',   thumbKey: 'modal-score',  description: '성적 입력·수정용 와이드 모달. 학평·실채점 토글과 과목별 점수표를 포함합니다.' },
  { label: 'Bulk Upload',   hash: '#bulk-upload',   thumbKey: 'modal-bulk',   description: 'Excel 일괄 성적 업로드 모달. 4단계(소개→미리보기→동기화→완료) 플로우로 진행됩니다.' },
  { label: 'Share',         hash: '#share',         thumbKey: 'modal-share',  description: '프로필 공유 링크 생성 모달. 비밀번호 설정, URL 복사, SMS 전송 기능을 포함합니다.' },
  { label: 'Intro',         hash: '#intro',         thumbKey: 'modal-intro',  description: '온보딩·패치노트 슬라이드 캐러셀 모달. 좌우 분할 레이아웃과 네비게이션을 지원합니다.' },
  { label: 'Drawer',        hash: '#drawer',        thumbKey: 'modal-drawer', description: '화면 하단에서 올라오는 비교 드로어. 드래그 핸들로 높이 조절이 가능합니다.' },
];

export function modalGuideHref(item: Pick<ModalCatalogItem, 'hash'>): string {
  return `/design?guide=modal${item.hash}`;
}
