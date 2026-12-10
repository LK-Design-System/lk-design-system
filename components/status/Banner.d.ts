import * as React from 'react';

export interface BannerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /**
   * 톤. canonical은 `signal · positive · cautionary · negative`이며 `info · success · warning · error`는
   * canonicalise 이전 소비자를 위해 동결된 별칭입니다(같은 표면으로 정규화되며 새 코드에서는 쓰지 않습니다).
   * 기본값은 canonical 표기입니다 — 이전 기본값 `"info"`는 같은 표면으로 정규화되던 별칭 표기였습니다.
   * @default "signal"
   */
  tone?: 'signal' | 'positive' | 'cautionary' | 'negative' | 'info' | 'success' | 'warning' | 'error';
  /** 표면 배치. embedded는 부모 패널 내부의 edge-to-edge 상태 띠입니다. @default "standalone" */
  variant?: 'standalone' | 'embedded';
  /** 굵은 헤드라인 줄. */
  title?: React.ReactNode;
  /** 본문 메시지. */
  children?: React.ReactNode;
  /** 상태를 직접 해결하거나 관련 상세로 이동하는 단일 저강조 액션 노드. */
  action?: React.ReactNode;
  /** 닫기 버튼 표시; 클릭 시 호출. */
  onClose?: () => void;
  /** 닫기 버튼의 접근성 레이블. @default "닫기" */
  closeLabel?: string;
  /**
   * tone 글리프 대신 둘 아이콘(예: `<Icon name="fire-fill" size={20} />`). 색은 tone 전경색, 자리는 20px로 tone 글리프와 같다.
   * 상태 종류가 아니라 사건 종류(화재, 쓰러짐)를 알려야 할 때만 쓴다. Toast·Snackbar의 `icon`과 같은 이름이다.
   */
  icon?: React.ReactNode;
}

/** 인라인 공지 바 — 독립형 또는 부모 표면에 결합된 틴트 상태 띠. */
export function Banner(props: BannerProps): React.JSX.Element;
