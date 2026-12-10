# Changelog

All notable package-facing changes are recorded here. The package follows semantic versioning once external publication is enabled; while `private: true` remains in effect, each release candidate must still maintain the current-version section.

## 0.4.26 - 2026-12-10

Paired Robotics release: `0.1.0-rc.53` (unchanged).

- 좁은 폭(400px 이하)에서 `Banner`가 동작 버튼을 메시지 아래로 내리는 것을 본문(children)이 있을 때만으로 줄였습니다. 제목 한 줄 띠는 버튼을 옆에 둬 한 줄을 지킵니다. 전에는 폰에서 제목이 다 들어가도 버튼 때문에 띠가 두 줄(84px)이 됐습니다. 본문이 있는 띠는 그대로입니다.

## 0.4.25 - 2026-12-10

Paired Robotics release: `0.1.0-rc.53` (unchanged).

- `Banner` 제목 줄 높이를 `--body2-reading-line`(24px)으로 고정하고, 동작 칸도 그 높이로 둬 버튼을 줄 가운데에 놓았습니다. 전에는 28px 글자 버튼이 줄을 키워, 한 줄 띠에서 아이콘·제목은 위로, 동작 버튼은 아래로 치우쳤습니다(띠 가운데에서 2.5px 위, 0.5px 아래). 한 줄 띠 높이는 57px에서 52px가 됩니다.

## 0.4.24 - 2026-12-10

Paired Robotics release: `0.1.0-rc.53` (unchanged).

- `Banner`에 `icon`을 추가했습니다. tone 글리프 대신 사건 종류(화재·쓰러짐 등)를 알리는 아이콘을 둘 수 있고, 색은 tone 전경색, 자리는 20px로 tone 글리프와 같습니다. 전에는 negative 띠가 늘 원 안의 ✕를 써서, 닫을 수 없는 긴급 알림 띠에서 닫기 버튼처럼 보였습니다. `Toast`·`Snackbar`의 `icon`과 같은 이름이고, 주지 않으면 지금과 같습니다.

## 0.4.23 - 2026-12-10

Paired Robotics release: `0.1.0-rc.53` (unchanged).

- `Drawer` 부제목을 제목 아래 줄이 아니라 제목 옆에 둡니다. 옅은 색(`--color-semantic-label-alternative`)·중간 굵기로 보이고, 폭이 모자라면 부제목부터 말줄임됩니다. 제품 화면 제목 옆 말과 같은 위계입니다.

## 0.4.22 - 2026-12-10

Paired Robotics release: `0.1.0-rc.53` (unchanged).

- `DataToolbar` 필터 창(좁은 화면의 Drawer) 본문 여백을 Drawer 기본 토큰으로 되돌렸습니다. 전에는 본문만 20px(`--space-5`)로 고정되고 스크롤바 자리까지 비워 둬, 칸들이 제목·완료 버튼보다 왼쪽 4px, 오른쪽 19px 안쪽에서 끝났습니다.

## 0.4.21 - 2026-12-09

Paired Robotics release: `0.1.0-rc.53` (unchanged).

- `ViewerToolbar`에 `size`(`sm` 28px 기본, `md` 40px)를, `Map2DCanvas`에 `controlSize`를 추가했습니다. 확대·축소·보기 초기화 버튼이 28px로 고정돼 폰에서 손가락으로 누르기 작았습니다. 기본값은 그대로라 기존 화면은 바뀌지 않습니다.
- `BottomNav` 글자를 11px(`--caption2-size`)에서 12px(`--caption1-size`)로 키웠습니다. 선택된 탭은 주 색 글자와 아이콘 뒤 알약 바탕(`--color-semantic-primary-surface-normal`)으로 보입니다. 전에는 굵기만 달라 지금 탭이 잘 안 보였습니다.
- `DatePicker` 칸이 감싸는 틀의 폭을 따르게 했습니다. 전에는 `full`이 없으면 칸이 200px로 고정돼, `DataToolbar` 필터 창처럼 부모가 틀을 늘려도 `Select`와 달리 칸만 짧게 남았습니다. 혼자 놓였을 때 모양(최소 200px)은 그대로입니다.

## 0.4.20 - 2026-12-09

Paired Robotics release: `0.1.0-rc.53` (unchanged).

- `Sheet`의 제목·본문·버튼 줄 좌우 여백을 22px에서 `--space-4`(16px)로 줄였습니다. 모바일 화면 가장자리 여백(16px)과 맞지 않아, 시트 안 목록과 칸이 다른 화면보다 6px씩 안쪽에서 시작했습니다. 위아래 여백은 그대로입니다.

## 0.4.19 - 2026-12-09

Paired Robotics release: `0.1.0-rc.53` (unchanged).

- 접힌 `UserMenu`(`collapsed`) 버튼을 아바타와 같은 30px 원으로 바꿨습니다. 전에는 위아래 6px 여백이 있는 둥근 네모(30×42)라, 메뉴를 열면 동그란 아바타 뒤에 네모난 선택 바탕이 보였습니다. 펼친 상태는 그대로입니다.

## 0.4.18 - 2026-12-09

Paired Robotics release: `0.1.0-rc.53` (unchanged).

- `Select` 같은 고정 위치 목록이 아래 자리가 모자라 위로 뒤집혀 열릴 때, 목록을 트리거 바로 위에 붙입니다. 0.4.17까지는 위쪽 자리를 목록 내용 높이로 잡아, 목록이 자기 최대 높이(`Select` 260px)로 짧게 그려지면 그 차이만큼 트리거에서 떨어져 화면 위쪽에 떴습니다. 뒤집을지는 전처럼 내용 높이로 정합니다.
- `IconButton`의 `plain`은 누를 수 없을 때도 바탕과 테두리를 채우지 않고 아이콘만 흐리게 합니다. 0.4.17까지는 회색 바탕과 테두리가 생겨, 도구 줄 아이콘 사이에 상자가 보였습니다. 다른 `variant`는 그대로입니다.

## 0.4.17 - 2026-12-09

Paired Robotics release: `0.1.0-rc.53` (unchanged).

- `Select`·`Textarea`·`DatePicker`·`TimePicker`에 키보드 포커스가 오면 테두리도 포커스 색으로 바꿉니다. 0.4.16에서는 회색 테두리가 남아 파란 링 안쪽에 회색 선이 한 줄 더 보였습니다. 이제 `Input`과 같이 선 하나로 보입니다. 오류 칸은 빨간 테두리를 그대로 둡니다.

## 0.4.16 - 2026-12-09

Paired Robotics release: `0.1.0-rc.53` (unchanged).

- `Select`·`Textarea`·`DatePicker`·`TimePicker`의 키보드 포커스 표시를 한 겹으로 줄였습니다. 이 요소들은 포커스 테두리와 halo를 직접 그리는데, 전역 `:focus-visible` 링이 2px 띄워 한 번 더 그려 세 겹으로 보였습니다. 이제 `Input`처럼 테두리에 붙은 2px outline 하나만 보이고 halo는 없습니다. 마우스로 연 상태의 테두리와 halo는 그대로입니다. forced-colors에서는 `Highlight` outline을 그립니다.

## 0.4.15 - 2026-12-09

Paired Robotics release: `0.1.0-rc.53` (unchanged).

- `Select`를 `withinPortal={false}`로 쓸 때 목록 폭이 글자 길이로 잡혀 입력칸보다 좁던 문제를 고쳤습니다. 이제 Portal일 때와 같이 목록이 입력칸과 같은 폭입니다.

## 0.4.14 - 2026-12-08

Paired Robotics release: `0.1.0-rc.53` (unchanged).

- `Drawer`, `Modal` 같은 포커스를 가두는 창 안에서 `DatePicker`·`TimePicker` 같은 팝업이 열리자마자 닫히던 문제를 고쳤습니다. 팝업이 첫 포커스를 받는 순간 창이 포커스를 되돌려 가져가던 것이 원인이었습니다.
- `DatePicker`에서 포커스가 없는 다른 날짜를 마우스로 눌러도 선택되지 않고 달력만 닫히던 문제는 0.4.13에서 함께 고쳐졌습니다.

## 0.4.13 - 2026-12-08

Paired Robotics release: `0.1.0-rc.53` (unchanged).

- `Input`, `PasswordInput`의 포커스 표시를 테두리에 붙였습니다. 2px 간격 때문에 파란 테두리와 바깥 선이 두 줄로 보이던 문제를 고쳤습니다.

## 0.4.12 - 2026-11-19

Paired Robotics release: `0.1.0-rc.53` (unchanged).

- 녹화 영상 재생·탐색·시간·음소거·전체 화면 요청을 공통으로 제공하는 `VideoPlaybackControls`를 추가했습니다. 키보드 탐색과 24px 탐색 조작 영역을 지원합니다.
- `TimePicker`에 초 정밀도, 단일 필드 팝업, 최소·최대 및 불연속 허용 시간 범위를 추가했습니다. `DatePicker`는 달력 팝업을 Portal에 렌더링해 부모 경계에서 잘리는 문제를 해결했습니다.
- `Table`의 모바일 속성표·목록, `Drawer`의 모바일 전체 너비, `Prose`의 읽기·밀집 모드를 추가했습니다.
- `ConfirmDialog`의 확인 문구 입력, `Lightbox`의 비율 보존 화면 맞춤, 복합 입력 필드의 공통 포커스 표시를 추가했습니다.
- `save` 아이콘과 영상 위 정보 표시에 사용하는 시맨틱 색상 토큰을 추가했습니다.

## 0.4.11 - 2026-10-26

Paired Robotics release: `0.1.0-rc.53` (unchanged).

### Fixed

- `LineChart`의 터치·마우스 선택 시 SVG 전체에 나타나던 브라우저 기본 포커스 테두리를 제거하고, 키보드 탐색에는 테마 포커스를 유지합니다. 시점 선택과 툴팁, 방향키·Home/End·Escape 동작은 유지합니다.

### Added

- `Drawer.headerStyle` 공개 합성 지점을 추가했습니다. 기존 헤더의 기본 표현을 유지하면서 탐색 셸이 safe-area 여백과 이어지는 표면의 구분선을 명시할 수 있습니다. 패널의 좌우 슬라이드, 배경, 키보드 초점·복원과 reduced-motion 동작은 유지합니다.

## 0.4.10 - 2026-10-24

Paired Robotics release: `0.1.0-rc.53` (unchanged).

### Fixed

- `LineChart`의 축 최솟값·최댓값과 양 끝에 있는 점 마커가 plot 경계에서 잘리던 문제를 수정했습니다. 선과 툴팁 가이드는 plot 안으로 잘라내고, domain 안의 마커는 원 전체를 표시합니다. domain 밖의 점은 표시하지 않으며 단일 점, 데이터 값, 축 범위와 툴팁 동작을 유지합니다.

## 0.4.9 - 2026-10-18

Paired Robotics release: `0.1.0-rc.53` (unchanged).

### Fixed

- `Input`·`PasswordInput`이 둥근 control 외곽에 포커스 표시 하나를 그리도록 통일했습니다. 텍스트 입력은 포인터 조작 후에도 `:focus-visible`이 될 수 있으며, 내부 사각 outline과 외곽 halo가 겹치지 않습니다. 오류 테두리와 보조 버튼의 독립 키보드 포커스는 유지합니다.
- 릴리스의 패키지 버전 조회에서 인증·통신·JSON·Node 실행 실패를 미발행으로 처리하지 않고, VM 준비 전에 중단하도록 고쳤습니다.

- `Toast`와 `ToastStack`의 가용 폭을 제한해 320px 화면에서 20px 가장자리 여백 안으로 줄어들도록 수정했습니다. 긴 URL·식별자는 정보 손실 없이 줄바꿈하며, 넓은 화면의 335px 최소 폭과 520px 최대 폭, action·닫기·키보드·타이머·라이브 영역 계약을 유지합니다.
- Portal 개발 소비용 Toast-only 후보는 검증 기준 `ec9c770a0f27b26911361b66eed0f0e76f29ca45`에 승인된 Toast 수정 `2e93db3363bdb6ae0138dd74cffae02ab1dfcc9a`의 6파일 diff와 새 버전 메타데이터·공식 Linux 생성물만 적용한 별도 후보로 유지합니다. 이 canonical main 통합본은 기존 Input/Select·Chat·R8 변경과 수동 검토 기록을 보존하며 registry 발행본이 아닙니다.

## 0.4.8 - 2026-10-11

Paired Robotics release: `0.1.0-rc.53` (unchanged).

### Added

- `Drawer`에 `headerSize="auto"|"sm"`을 추가했습니다. 기본 `auto`는 기존 density별 여백을 유지하며, `sm`은 상하 8px·좌우 20px로 32px control을 둔 한 줄 헤더를 49px로 구성합니다. 본문·푸터 밀도와 control 크기는 유지합니다.
- `Drawer.headerActions`로 보조 명령을 제목의 말줄임 영역 밖, 닫기 버튼 앞에 배치합니다. 긴 제목에서도 명령과 포커스 표시가 잘리지 않습니다.
- `ShellPanel density="compact"`, `ListCell typography="small"`, `EmptyState size="sm"`, `ResourceState density="compact"`·`emptyReason`을 추가했습니다. 좁은 목록에서도 차단 상태와 초기·검색·필터 빈 상태를 구분합니다.
- `Table`과 공개 셀 스타일 helper에 `size="xs"`를 추가했습니다. 헤더는 32px, 한 줄 데이터 행의 최소 높이는 36px이며 긴 콘텐츠는 자연스럽게 늘어납니다.
- `MessageComposer layout="inline"`을 추가했습니다. 단순 입력과 44px 보내기·중지 버튼을 한 행에 배치하고, 첨부나 보조 동작이 있으면 전체 너비 입력과 동작 행으로 전환합니다.
- `ConversationList titleLines={2}`, `Prose typography="chat"`, `SourceDisclosure inlineDetails`를 추가했습니다. 긴 대화 제목, 16px/24px 채팅 본문과 표 스크롤, 출처 종류·위치를 표시하며 상세 행의 동작 영역은 44px로 확보합니다. `FileUpload presentation="button"`으로 기존 native 파일 선택기를 LDS 버튼 형태로 사용할 수 있습니다.
- `OverlayPortal interactionOpen`으로 시각적 퇴장 유지와 자식 overlay의 실제 상호작용 수명을 구분합니다.

### Changed

- `ShellPanel` 주 동작을 36px 행으로 맞추고 현재 동작을 상시 배경 채움 대신 semibold로 표시합니다. 기본 한 줄 `ConversationList`는 메뉴가 보일 때 필요한 영역을 확보하며 전체 제목을 native title에도 남깁니다.
- `MessageComposer`의 기본 stacked 입력 시작 높이를 comfortable 48→40px, compact 40→32px로 줄였습니다. placeholder 색을 컴포넌트가 소유하고, 컨테이너 너비가 바뀔 때 초안 높이를 다시 계산합니다. `onStop`이 없으면 non-idle에서 중지 버튼 대신 초점을 유지하는 대기 control을 표시합니다.
- Button 상태 색상, SegmentedControl 선택면, Switch 노브와 Accordion·Collapsible 펼침에 기존 LDS motion token을 적용했습니다. 값·ARIA·callback은 즉시 반영하고 reduced-motion에서는 최종 상태를 유지하며 보간을 생략합니다.
- Modal·Popover·Sheet에 열림·닫힘 전환을 적용했습니다. 닫히는 즉시 포커스·상호작용·접근성 상태를 해제하며, 빠른 재오픈과 중첩 overlay에서도 퇴장 타이머와 이전 자식 상태가 남지 않도록 했습니다.
- 사용을 마친 ShellPanel 호환 토큰 3개의 이전 경로와 보존 계획을 문서화했습니다. 기존 선언 값은 보존하며 `0.5.x`까지 유지하고 `0.6.0`에서 검토합니다. 기한만으로 자동 제거하지 않습니다.

### Fixed

- Input·SearchField의 키보드 포커스를 전체 control을 둘러싼 표시 하나로 통일했습니다. CSS cascade layer에서도 안쪽 사각 링이 되살아나지 않으며 보조 버튼은 독립 포커스를 유지합니다. Select는 옵션·체크 표시·스크롤바와 글꼴 변경까지 반영해 팝업 너비를 계산합니다.
- `DataToolbar layout="auto"`가 필터·정렬 묶음의 실제 너비에 따라 한 행·두 행·Drawer 배치를 선택하도록 고쳤습니다. 필터 묶음이 중간에 갈라지지 않고 필터 Drawer는 최대 420px를 유지합니다.
- `DashboardShell` 모바일 내비게이션을 단일 Drawer 스크롤로 구성했습니다. 넓은 화면으로 전환할 때 닫힘을 요청하고 main으로 포커스를 돌려, 모바일로 돌아왔을 때 이전 열린 상태가 재등장하지 않게 했습니다.
- Storybook의 자료 준비 예제 이름·역할 순서와 컴포넌트 선택 안내를 정정했습니다. 채팅 표 스크롤 예제는 글꼴과 overflow focus 반영을 기다린 뒤 기존 조건을 검사합니다.

## 0.4.7 - 2026-10-09

Paired Robotics release: `0.1.0-rc.53` (unchanged).

### Added

- 레일 + 맥락 패널 셸(owner 승인 L-S1~L-S12): `DashboardShell topology="rail-panel"`과 `panel`·`panelOpen`·`onPanelOpenChange`·`panelId`·`panelMode`·`panelReturnFocusRef`를 추가했습니다. docked 레일(64px)과 패널(240px)이 전체 높이 두 열이 되고 main만 스크롤되며, 읽기·Tab 순서는 건너뛰기 → 레일 → 패널 → header → main입니다. 768~1023px에서는 패널이 덮는 overlay(접힘 시작, Escape로 닫힘), 768px 미만에서는 레일 항목과 패널을 합친 드로어 하나입니다. `NavRail`에 `surface="docked"|"drawer"`, `appearance="neutral"`, `header`·`footer` 슬롯, `getItemCurrent`(영역 안 화면은 `aria-current="true"`)를 추가했고, docked는 항목 56px·캡션 상시·말줄임 시 Tooltip·7개 상한 개발 경고·600px 문서 높이에서 무스크롤입니다. 새 컴포넌트 `ShellPanel`(제목, 동작 최대 2개, 목록 행 해부의 주 동작, 스크롤 구역 하나)과 `ConversationList`(날짜 묶음, 링크 행과 형제 「더 보기」 메뉴, 현재 항목 채움 + 굵기, 로딩·빈 목록·오류·더 불러오기)를 추가했습니다. NavRail·SideNav·BottomNav의 공존 규칙을 「같은 목적지 층을 중복하지 않는다, rail-panel의 레일과 패널은 다른 층」으로 고쳤습니다. 기존 `header-first`·`side-first`·floating `NavRail` 출력은 바뀌지 않습니다.
- `SideNav`에 `appearance="neutral"`을 추가했습니다. 테마를 따르는 무채색 셸이며 현재 목적지를 무채색 상시 채움(`cool-neutral-96`, 다크 `-20`) + `label-normal` + 굵기로 표시하고, 배지와 접힌 레일 proxy 타일도 무채색입니다. 내비게이션 안의 파랑은 키보드 포커스 링뿐입니다. 표면은 새 atomic `navy-wash-98`(`#F7F9FC`, 흰 본문 대비 1.055:1)이고 다크는 `background-band`의 raw literal `#0E121F`를 `navy-wash-6`으로 승격해 함께 참조합니다(band 값 불변). 새 component token `--component-side-nav-neutral-*` 15개, 대비 쌍 11개(라이트·다크)를 추가했습니다. forced-colors에서는 세 외형 모두 현재 leaf가 `SelectedItem`(fallback `Highlight`)을 받습니다. 기존 `default`·`brand` 출력은 forced-colors 규칙 외에는 바뀌지 않습니다. `NavRail` 문서의 「시안 워시 + 시그널 잉크」 설명을 실제 구현(primary 틴트 + `label-normal` + 굵기)에 맞게 고쳤습니다.
- `ProductLockup`에 `endorsement` 축을 추가했습니다. 기본 `"mark"`는 기존 「LK PORTAL」·「LK CONSOLE」과 출력이 같습니다. `"company"`는 회사 inline 로크업(LK + Montserrat Bold 700 `ROBOTICS`) 뒤에 승인 제품명을 canonical 대소문자 Montserrat SemiBold 600 outline으로 붙인 회사 보증 형이며, 현재 `product="portal"`(「LK ROBOTICS Portal」)만 승인되어 있습니다(제품 로크업 표준 1.4.0, 로고 표준 4.1.0, product lockup constructionVersion 3). 제품명 cap height는 `ROBOTICS`와 같고 baseline을 공유하며, `ROBOTICS` 잉크 끝에서 LK 심볼 보이는 폭의 0.525배(약 0.567924X) 간격을 둡니다. 「ROBOTICS Portal」을 글자로 조판했을 때의 잉크 간격(약 0.550X)에 맞춘 값으로, 제품명이 회사명 뒤의 별도 단어로 읽히게 합니다(owner 결정 2026-10-09). mark 형의 0.35배 간격과 LK–ROBOTICS 0.25배 간격은 그대로이며, 생성기는 company 형 간격을 별도 값으로 검증합니다. viewBox 높이는 inline과 같아 같은 `height`에서 X가 같습니다. 기본 28px·최소 20px(최소 슬롯 폭 237.237513px), positive/reverse, 비례 축소만 지원하고 compact는 지원하지 않습니다(`compact`와 함께 쓰면 TypeError). 기본 접근성 이름은 `LK ROBOTICS Portal`입니다. 루트 자산 `lk-lockup-company-portal-navy.svg`·`-white.svg`를 추가했습니다(platform manifest에는 포함하지 않음). 생성기는 회사 단위를 `scripts/brand/inline-construction.mjs`로 다시 계산해 `ROBOTICS_INLINE_*`와 같은지 검증합니다. 회사 로고 construction(constructionVersion 7), 기존 SVG, mark 형 출력은 바뀌지 않으며 platform manifest는 표준 version과 governance SHA만 바뀝니다. 승인 기록은 owner가 `lk-logo-governance.json` `approvalRecords`에 직접 남겨야 합니다.

### Changed

- `SideNav` 섹션 제목을 모든 외형에서 11px bold 대문자·자간 1px에서 입력한 대로의 문장형 13px(`--label2-size`) medium·자간 0으로 바꿨습니다. 한국어 제목에서 대문자 변환이 의미가 없고 1px 자간이 음절 간격을 벌렸기 때문입니다. 색(각 외형의 subtle 잉크), padding, 접힌 레일 hairline은 그대로입니다. **SideNav를 쓰는 모든 화면의 섹션 제목 모양이 바뀝니다**(Portal, 궁릉 등). SideNav가 보이는 visual baseline은 Linux export로 갱신해야 합니다.
- 앞 색 띠 금지 규칙(`AGENTS.md`, `docs/TOKEN_GOVERNANCE.md`)의 승인된 선택 상태 예시를 `SideNav`의 선택 처리 전체로 넓혔습니다: `default` 외형은 accent 글자, `neutral` 외형은 무채색 행 채움 + 굵기입니다. 행·카드·칩·알람·callout 앞쪽 2px 이상 색 띠를 금지하는 규칙 자체와 `check:no-leading-bars`는 바뀌지 않았습니다.

### Fixed

- `SideNav` `default`의 비선택 행 hover·pressed 글자를 `label-alternative`에서 `label-neutral`로 한 단계 올렸습니다. 다크에서 hover 3.90:1, pressed 3.68:1로 AA에 못 미쳤고 지금은 5.92 / 5.54:1입니다(라이트 hover 글자도 4.99에서 8.47:1로 진해집니다). 공용 semantic 값은 바꾸지 않았고 SideNav 내부 역할 매핑만 바꿨습니다. 키보드 Space로 누른 `:active` 상태가 배경만 바꾸고 rest 글자를 남기던 문제도 고쳐 모든 외형에서 글자색이 함께 바뀝니다. `check:color-contrast`에 default·brand hover/pressed 글자 쌍을 추가하고 중복된 brand 쌍 2개를 정리했습니다.
- `MessageComposer`의 포커스 표시를 하나로 줄였습니다. 안쪽 textarea가 전역 `:focus-visible` 사각 링(`!important`)에 걸려 shell 안에 2px primary 사각형을 그리고, shell이 primary border와 4px `focus-ring` halo를 함께 그려 클릭만 해도 세 겹이 보였습니다. 이제 shell border만 새 component token `--component-message-composer-border-focus`(`cool-neutral-60`, 흰 shell 대비 3.45:1, 다크 elevated shell 대비 4.61:1)로 한 단계 진해지고 halo와 두께 변화는 없습니다. textarea는 product 규칙으로 전역 링에서 제외되며, slot과 send/stop 버튼의 2px 링은 그대로입니다. forced-colors에서는 focused shell이 `Highlight` outline을 그립니다.

## 0.4.6 - 2026-10-08

Paired Robotics release: `0.1.0-rc.53` (unchanged).

### Fixed

- `AnnotatedImage`의 primary `signal` 톤 영역 라벨 글자색을 static black에서 inverse label(라이트 흰색·다크 근검정)로 바꿨습니다. 0.4.5 색상 릴리스로 primary가 라이트 `#2463D4`·다크 `#79A5F2`가 되면서 검정 글자 대비가 라이트에서 3.81:1로 떨어져 `check:a11y`가 실패했습니다. 바꾼 뒤 라이트 5.51:1, 다크 7.9:1이며 status 톤은 그대로 검정(≥6.1:1)입니다.

### Changed

- 기업 표기형의 `주식회사 엘케이로보틱스`를 Noto Sans KR ExtraBold `wght=800` v2.004-H2에서 UI 타이포그래피와 같은 **Pretendard ExtraBold 800** v1.3.9로 바꿨습니다(로고 표준 4.0.0, constructionVersion 7). 자간 0.105em, 보이는 폭 1.9X, 0.21X 간격, 중앙 정렬은 그대로이고 글자 높이는 0.155X에서 0.157X로 사실상 같습니다. 로고와 UI의 한국어 글꼴을 하나로 통일하기 위한 결정이며, 생성기는 가변 TTF·fontkit 인스턴스 경로 대신 정적 woff2를 핀하고 `vendor/pretendard-v1.309` 사본과 `assets/fonts/Pretendard-ExtraBold.woff2`의 SHA-256 일치를 검증합니다. `vendor/noto-sans-kr-v2.004-h2`는 제거합니다. 기업 표기형 SVG 2종·master·플랫폼 자산이 재생성됩니다.
- 가로형(inline·banner) 회사 워드마크 `ROBOTICS`를 Montserrat **Bold 700** v7.222로 바꾸고 심볼과의 간격을 심볼 보이는 폭의 0.2배에서 0.25배로 넓혔습니다(로고 표준 3.0.0, constructionVersion 6). 가로형에서 LK 심볼 대비 워드마크가 지나치게 무거워 보인다는 판단에 따른 결정이며, 세로형(stacked·official·tile·corporate·master)은 ExtraBold 800과 0.2배 간격을 유지하고 Portal 0.35배도 그대로입니다. 가로형 O 세로획은 기존 대비 82%, 워드마크 폭은 99%입니다. `lk-logo-paths.js`가 가로형 전용 `ROBOTICS_INLINE_PATHS`(글꼴 단위 원본 글리프)를 새로 내보내고, `ROBOTICS_INLINE_TRANSFORM`·`ROBOTICS_INLINE_SCALE`은 stacked 변환에 상대적인 값에서 그 글리프를 직접 배치하는 절대 변환·배율로 바뀝니다. `ROBOTICS_PATHS`는 세로형 그대로입니다. 가로형 SVG 4종·플랫폼 자산이 재생성되고 최소 슬롯 폭이 inline `156.254307`, banner `136.963949`로 바뀝니다. `vendor/montserrat-v7.222`에 Bold 바이너리를 추가로 핀합니다. Portal·ProductLockup의 SemiBold 600 제품명은 변경 없습니다.

## 0.4.5 - 2026-10-08

Paired Robotics release: `0.1.0-rc.53` (unchanged).

### Changed

- Adopt the approved Primary blue family: light primary `#2463D4`, dark ink `#79A5F2`, and dark filled actions `#2260CE`.
- Align selection, focus, information, and chart accents with the same semantic family while preserving the brand and existing public Blue anchors.
- Document and enforce state contrast, including dark pressed filled actions.

## 0.4.3 - 2026-09-29

Paired Robotics release: `0.1.0-rc.53` (unchanged).

### Added

- Callout `variant="bordered"` adds a restrained tonal outline while keeping the existing tint and dimensions.
- Callout and Blockquote `radius="body"` align compact reading surfaces to the existing 8px radius token.

## 0.4.2 - 2026-09-25

Paired Robotics release: `0.1.0-rc.52`. Dark-mode fix for inverse surfaces, and the last satellite
references to the deprecated status names.

### Fixed

- `LogViewer`, `Tooltip`, `Snackbar`, `Footer` and `AnnotatedImage` stay dark in both themes. In dark
  mode `inverse-background` flips to white while the white-alpha `inverse-*-soft`, `-fill`, `-line` and
  `-icon-muted` roles do not, so these surfaces showed white text on white (LogViewer WARN 1.92:1,
  ERROR 2.90:1). Their root now renders under `data-theme="light"`, matching light mode; see
  TOKEN_GOVERNANCE "Inverse surfaces".

### Changed

- Robotics and the 3D docs app no longer reference the deprecated bare status names; their external
  surfaces record the `-foreground` roles they now read.

## 0.4.1 - 2026-09-25

Paired Robotics release: `0.1.0-rc.51`. Color roles from the 2026-09-24 color review. Nothing is
removed; the deprecated names below keep their values until 0.5.0.

### Added

- `--color-semantic-status-negative-fill` and `-on-fill` (red-30 + white, 7.26:1 in both modes):
  the solid fill for an alarm or destructive confirm the operator must act on now. `Button`
  `danger` now draws from it (same value), and `SpeedDial`'s danger action moves to it from the
  banned vivid fill.
- `--color-semantic-status-*-signal`: the vivid status hue under its own name.
- `--color-semantic-primary-ink` and `-ink-strong`: primary-hue text, link and 1px border roles
  whose contrast rises with strength in both modes (4.5:1+ on page, alternative, elevated and the
  primary tint).
- `npm run check:deprecated-tokens` (in `check:fast`): components, stories and hand-written token
  CSS may not reference a token `tokens/source.json` marks deprecated.

### Changed

- Every LDS component and story reference to a status color names its role (`-foreground`,
  `-text`, `-signal`, `-fill`). Light indicators that were below 3:1 now use the darker
  foreground.
- Near-duplicates fold into ramp stops: `blue-50` takes the primary value `#3878B3` (dark
  `primary-fill` 4.85 → 4.66:1, still AA), accent cyan and light-blue reference their stops, and
  cautionary foreground uses `orange-40` (3.25:1). Every shift is at most 5/255 per channel.
- `LogViewer` paints INFO lines with `inverse-primary` instead of the light-blue accent.
- `primary-strong` and `primary-heavy` are documented as fill steps, not text.

### Deprecated (removal 0.5.0)

- `--color-semantic-status-positive|cautionary|negative` → a named role (see TOKEN_GOVERNANCE).
  Robotics (2), 3D (8), Slides (28) and LK Portal (6) move when they take this release.
- `--color-semantic-accent-background|foreground-light-blue` and `-red-orange`: they read as
  selected/info or as a status. No consumer references.
- `--color-atomic-orange-39` → `orange-40`.

## 0.4.0 - 2026-09-24

Paired Robotics release: `0.1.0-rc.50`. This release removes the interaction tokens deprecated in
2026-07. Nothing in Core, Product, Robotics or the LK product repositories referenced them.

### Removed (breaking)

- `--interaction-layer-*` and `--interaction-opacity-*` (8 tokens, deprecated since 2026-07). No
  LDS, satellite or LK product code referenced them. Use `fill-alternative`, `fill-normal` or
  `fill-strong` for the layers; hover, pressed and focus are expressed per component family and
  by the focus ring, never by opacity. See `TOKEN_GOVERNANCE.md` for the full table.

## 0.3.0 - 2026-09-24

Paired Robotics release: `0.1.0-rc.49`. This release removes the color tokens deprecated in 0.2.11.
Nothing in Core, Product, Robotics or the LK product repositories referenced them.

### Removed (breaking)

- `--color-atomic-neutral-*` (14 steps). Use `--color-atomic-cool-neutral-*` at the same step;
  every step exists there and differs by at most 2/255 per channel.
- `--color-semantic-accent-violet` and `--color-semantic-accent-cyan`. Both were transparent in
  both modes, so an old reference painted nothing before and still paints nothing. Use
  `accent-background-violet|cyan` for fills and `accent-foreground-violet|cyan` for text and icons.

## 0.2.13 - 2026-09-24

Paired Robotics release: `0.1.0-rc.48`. This release adds the dense Fleet list for large fleets and
documents how an ops monitoring surface is composed. No Core, Theme or Product runtime changes.

### Added

- Robotics `FleetRobotRow` `layout="row"`: one line per robot with no card chrome, a 1px divider,
  and badges side by side. Its vertical padding comes from ListCell `small`, so
  `data-lds-profile="ops"` sets the row to 36px (card layout is about 66px). Card layout stays the
  default for small fleets and mobile.
- Robotics `RobotStatusCard` `surface="plain"` for list rows. Cards also rest without a shadow,
  matching 0.2.12.
- `DENSITY_AND_EXPRESSION_PROFILE_CONTRACT.md` gains an ops monitoring composition guide. The ops
  surface is the `ops` profile over existing parts, and the finished screen belongs to the product.

## 0.2.12 - 2026-09-24

Paired Robotics release: `0.1.0-rc.47`. This patch acts on the 0.2.11 visual design review:
calmer shapes, a brand-correct dark logo, and no leading color bars. Nothing is removed. The radius
scale changes are recorded in `docs/references/lds-baseline/README.md`.

### Added

- `Lockup` `adaptive`: LK Navy in light; in dark, the white lockup on an LK Navy plate padded by
  the 0.5X clear space. LK_LOGO_STANDARD 6.2 approves white only on LK Navy. The dark shell had
  drawn the navy wordmark on the dark background, where it all but vanished.
- `npm run check:no-leading-bars`, part of `check:fast`, together with the matching rule in
  `TOKEN_GOVERNANCE.md` and `AGENTS.md`.

### Changed

- Radii come down one step. Controls go 12→8, menus 12→10, cards 16→12, dialogs 24→16 and
  containers 32→20; button sm/md go 8/10→6/8, chips 10→8 and menu items 10→6.
- Cards and Metric Cards rest without a shadow; shadows are reserved for overlays.
- Tag, StatusBadge and ContentBadge are 4px squares; only counts stay pills.
- AlarmCaseBanner follows the Banner anatomy: a tonal status icon instead of the 4px leading bar,
  and a tinted surface only while unacknowledged.
- ScheduleCalendar event chips follow StatusBadge, with a tonal surface and no border or leading
  edge. Back-to-back chips in the time grid are separated by a ring in the grid colour.
- Anchor marks the current item the way SideNav does (accent-blue text, bold), with no leading
  rule.
- Line Chart uses 1·2·2.5·5 ticks, puts the legend above the plot and the axis title at the axis
  end, keeps 2px non-scaling strokes, and places reference labels past the line end.
- Telemetry Gauge arcs use the `*-foreground` indicator roles; in light mode, cautionary had
  read as brown.

### Fixed

- Side Nav and Top Bar focus rings were clipped by their scroll containers; they are now drawn
  inside the element. The Command Palette input ring now follows the input radius.
- Hangul labels no longer take overline tracking. This covers the Metric Card label, `Overline`
  with Hangul text, and `.lk-overline:lang(ko)`. Metric Card icons are neutral.

## 0.2.11 - 2026-09-24

Paired Robotics release: `0.1.0-rc.46`. This patch finishes the color review that 0.2.10 began:
component colors follow nested theme scopes, loud accents calm down, and three tokens are
deprecated. Nothing is removed; the deprecated names go in 0.3.0.

Core now requires more Theme-provided component tokens, so Core and Theme must stay on the same
version.

### Added

- `--color-semantic-primary-fill`: the primary surface that carries static-white text or icons.
  It is primary-normal in light and primary-heavy in dark, where primary-normal gives white only
  3.39:1. Button primary/signal, Badge signal and Chip solid now point at it.

### Fixed

- 88 color and border component tokens (Button, Chip, Input, Card, Menu, Divider, viewer and
  others) lived only in `:root`, so inside a nested `.theme-dark` scope under a light page they
  kept light values. For example, Input and Chip stayed white with dark text. They are now emitted
  per theme from `tokens/source.json`, like the existing badge contracts.
- White text on dark primary-normal (3.39:1) in the MessageFeed count badge, ScheduleCalendar's
  today marker, the Avatar badge and FloorSelector's selected floor now uses `primary-fill`
  (4.85:1).
- Required marks in field labels and `ContentEditor` used the negative signal hue as text
  (3.44:1). They now use `status-negative-text` (7.04:1), as does
  `--component-input-required-color`.
- `data-viz-series-7` shared the primary hue, and series 1 and 7 were only dE 5.9 apart in light.
  It now uses the sky ramp (light-blue-30 / -70).

### Changed

- Lime, violet, pink and purple accents are capped at OKLCH chroma 0.17 on step 50, with lightness
  and hue kept, so decorative accents no longer outrank the status hues. Contrast against the page
  moves by at most 0.23. The 16 accent roles for those hues reference their atomic steps instead
  of repeating hex values.
- `TOKEN_GOVERNANCE.md` adds the `primary-fill` rule and a rule that keeps hue-colliding accents
  (light-blue next to primary, red-orange next to status) away from those meanings.

### Deprecated

- `--color-atomic-neutral-*`: every channel is within 2/255 of `cool-neutral` at the same step. Use
  `--color-atomic-cool-neutral-*`.
- `--color-semantic-accent-violet` and `--color-semantic-accent-cyan`: transparent in both modes.
  Use `accent-background-*` or `accent-foreground-*`.

## 0.2.10 - 2026-09-24

Paired Robotics release: `0.1.0-rc.45`. This patch clears contrast failures and adds one optional
action slot; no export, prop or token is removed.

### Added

- `Callout` optional `action`: one low-emphasis next step tied to the guidance, placed after title
  and body. Omitting it renders exactly as before.
- `Banner` puts title/body and action in one grid; below a 400px container the action wraps under
  the body instead of squeezing it. DOM and focus order stay content → action → dismiss. New
  `className` and `data-slot` hooks (root/icon/content/message/title/body/action/close).
- `TextButton tone="inherit"` takes the parent surface's accessible foreground, matching
  `Link tone="inherit"`.

### Fixed

- Dark primary-normal (#5390C9) gave white text 3.39:1 on primary and signal fills of `Button`,
  `Fab` and `IconButton`. Those fills now resolve per theme through component tokens —
  primary-normal in light, primary-heavy (#3775AF, 4.85:1) in dark — and also inside nested
  `.theme-dark` scopes.
- Light positive and cautionary indicators were under the 3:1 non-text minimum (2.47:1, 2.25:1).
  `status-*-foreground` (light) now uses green-40 (3.90:1) and orange-39 (3.35:1), and dots, icons,
  strokes and bar fills in Timeline, Progress, Meter, ConnectionBadge, BatteryGauge, LayerPanel,
  field status, PropertyField, SecretField and ElevatorFleetOverview use the foreground role. Dark
  mode is unchanged.

### Changed

- `lds-ui` agent skill: motion durations are named by token (`--dur-fast` / `--dur-base` /
  `--dur-slow`) instead of fixed milliseconds, since the expression profile sets the values.
- LDS3D conformance profile records the shipped `0.1.0-alpha.2` with current LDS pins and without
  Robotics UI.

## 0.2.9 - 2026-09-17

Paired Robotics release: `0.1.0-rc.44`. This patch adds one Core primitive; nothing existing
changes.

### Added

- `MissingValue` (Core / Content): the cell that has no value. LDS already fixed the rule in three
  documents — draw an em dash, speak `값 없음`, and never merge missing with an empty string, a
  numeric `0`, loading or error — but shipped no component, so the rule lived only in prose that
  told the product to do it in `column render`. One consumer alone reimplements it in 27 files, and
  nothing stopped a twenty-eighth from emitting a bare hyphen. The glyph is `aria-hidden` and the
  spoken text travels in `VisuallyHidden`, so what a reader announces no longer depends on how that
  particular reader treats a lone dash or an empty cell. `label` accepts the two sanctioned strings
  (`값 없음`, `해당 없음`) and nothing else; a cell is not the place to explain *why* a value is
  absent. The colour is `--color-semantic-label-alternative`: quieter than a real value, still AA.
  A collection with no rows at all remains `EmptyState`/`ResourceState` — that is a surface state,
  not cell data.

### Changed

- Storybook IA ledger: `LDS Product/Overlay/Drawer` takes the `변형·상태 · ` role prefix its
  contract spells out, `LED` joins the audience Latin allowlist beside `GNSS`/`GPU`/`HUD`, and the
  six description sentences left unreviewed on Schedule Calendar, Alarm Case and Dot Matrix Preview
  are recorded. `check:storybook-ia` is green again.

## 0.2.8 - 2026-09-09

Paired Robotics release: `0.1.0-rc.43`. This patch adds one column option and repairs a keyboard
gap in `Table`; nothing existing changes.

### Added

- `Table` column option `wrap`: let a long value wrap onto more lines instead of running out of its
  column. Cells are `white-space: nowrap` by default, so a column that declared neither `truncate`
  nor `wrap` painted its overflow over whatever the next column held — an action control included.
  A product detail table did exactly that: a description ran across its own edit button, and neither
  the value nor the button could be told apart. `truncate` was the only existing answer and it is
  the wrong one for free text, because the full value then survives only in a hover title, which a
  touch user never receives. Wrapping follows the Korean rule (`word-break: keep-all`), breaking
  between words and never inside one, with `overflow-wrap: anywhere` reserved for a single token
  wider than its column. `truncate` wins when both are set.

### Fixed

- `Table`: the horizontal scroll surface is now keyboard reachable. It was a plain `div` with
  `overflow-x: auto`, so columns past the fold could be reached with a pointer and with nothing
  else (WCAG 2.1.1, `scrollable-region-focusable`). `ScrollArea` already documents and implements
  that contract; the component that most needs it bypassed it. The surface now measures its own
  overflow and, only when it actually scrolls, takes `tabIndex={0}` and a `role="region"` named by
  the table itself — a second name would make a screen reader announce two things where there is
  one. A table that fits adds no tab stop. A caller that already declares `role`, `tabIndex` or a
  name keeps its own values.

## 0.2.7 - 2026-09-09

Paired Robotics release: `0.1.0-rc.42`. This minor adds one Product component and the alarm
lifecycle contract behind it; nothing existing changes.

### Added

- `AlarmCaseBanner` (Product / Operations): one operational alarm case with severity, lifecycle
  (`active · acknowledged · shelved · escalated · cleared`), freshness, link, authority and flood
  count as separate text axes; the persisted acknowledgement record (`actor · at · reason ·
  authority`) with an explicit `recorded | partial | missing` state; an acknowledge action carrying
  its blocked reason and pending state; and a labelled `remoteAction` group so acknowledging
  responsibility is never mistaken for a command sent to the machine. Alarm truth, lifecycle
  transitions, record persistence, sirens and remote transport stay product-owned.
- `docs/ALARM_LIFECYCLE_CONTRACT.md`: the composition contract behind that component — the five
  lifecycle states, the six independent axes, the acknowledgement evidence rules, the
  acknowledge-versus-remote-command separation, the keyboard and live-region policy, and the four
  pieces of product evidence that would reopen the roadmap R5 (O3) audit. Robotics readiness keeps
  O3 `unverified`: no pinned product persists an acknowledgement actor, time, reason and authority.

## 0.2.6 - 2026-09-08

Paired Robotics release: `0.1.0-rc.41`. This patch adds three additive axes that LK Portal's UI review
needed; no existing default changes.

### Added

- `Table` gained `columnLabelsHidden` (default `false`). It keeps `<th scope="col">` for assistive
  technology while removing the visible column band, for property tables ("항목 | 값") whose every row
  already states its own columns. The cell keeps its place and its declared width and loses only its
  padding, height and rule; the label itself moves into a clipped `<span>`.
- `DataCollectionPanel` gained `compactBelow` (`md | sm`, default `md`). It selects the container width at
  which `layout="auto"` swaps wide content for `compactContent`: `md` keeps today's 767px phone-width
  boundary, `sm` lowers it to 559px. The boundary reads the panel's CONTAINER, so a desktop shell with a
  224px navigation left a 750px-wide panel being treated as a phone; lists whose wide table survives that
  width now opt out without overriding `layout`.

### Fixed

- `Tabs` gives every tab a `--lds-tabs-min-tab-width` floor (24px). Tabs carry no inline padding by design,
  so a single-glyph label such as `팀` rendered a 13px pointer target, below the WCAG 2.2 target minimum.
  Every wider label is unchanged.

## 0.2.5 - 2026-09-08

Paired Robotics release: `0.1.0-rc.40`. This patch makes `Table` row heights real and
re-tunes the table cell padding tokens so single-line rows share one height; no public API
changes.

### Changed

- `Table` rows now really have a minimum height. The `size` row height (`sm` 44px, `md` 52px;
  `ops` profile 40px/48px through the new `--component-table-row-min-height-sm/md` tokens) is
  applied as the cell `height`, which table cells treat as a minimum; the `min-height` that
  0.2.2 set on cells has no effect in any engine, so rows shrank to their content. Single-line
  rows now share one height and the header row matches it; multi-line cells still grow.
- `Table` cell padding tokens shrink so single-line controls fit inside that row height:
  `--component-table-cell-padding-sm` `10px 12px` → `6px 12px`, `-md` `14px 16px` → `8px 16px`
  (ops `8px 10px` → `4px 10px`, `10px 12px` → `6px 12px`). With the old values a 24px tag or
  26px avatar pushed a 44px row to 45–47px. `getTableHeaderCellStyle` / `getTableDataCellStyle`
  follow the same values, so product-owned native tables stay row-for-row aligned.

## 0.2.4 - 2026-09-08

Paired Robotics release: `0.1.0-rc.39`. This patch carries the LK Control Gungneung coverage
extension: two additive Product components, one additive EquipmentStatusCard axis, one
cross-component pattern and the Gungneung coverage pins. No existing public API or token
value changes; registry publish, consumer re-verification, rollout and product deployment
are attested separately.

### Added

- `ScheduleCalendar` (Product / Operations): month, week and day projection of expanded
  time-bound events with a roving APG grid keyboard model, `onSlotSelect` day/hour selection,
  `onEventActivate`, month-cell `+N개` overflow, all-day row, overlapping-event column packing,
  `minTime`/`maxTime` time axis and a minute-ticking now indicator. Recurrence expansion,
  persistence, drag editing and the create/edit form stay product-owned. `Calendar` remains
  the single-value date input.
- `DotMatrixPreview` (Product / Operations): physical-panel preview of a 1-bit dot-matrix frame
  (`columns × rows`, MSB-first `bitmap` or `pixels`, hex `color`, controller `brightness`) with a
  `role="img"` accessible name, text summary, status slot and empty state. Rasterising text, wire encoding and transport stay product-owned; the prompt records
  the LED message editor composition (Input, Slider, ColorSwatch, StatusBadge, Button).
- `docs/ANNOUNCEMENT_CONTROL_PATTERN.md`: cross-component pattern for robot/PA announcement
  control (type Select, confirmed play/stop, priority-aware now-playing status, scoped mute with
  mandatory TTL and immediate unmute) composed from Select, Button, ConfirmDialog,
  StatusIndicator, StatusBadge and Banner.
- Coverage audit: Gungneung map (2D/3D), RTSP tile, gas chart, event feed and teleoperation
  sources are pinned as `supported by composition` on WF-02, WF-09, WF-15 and the ViewerFrame
  disposition; no code change.
- `EquipmentStatusCard` gained an additive `readout` / `readoutLabel` / `readoutTone` axis for
  equipment whose position value is the primary fact (current floor, door position, lift
  position). Omitted, the card renders exactly as before. The prompt records the elevator,
  automatic-door and stair-lift compositions that replace product-specific facility cards.

## 0.2.3 - 2026-09-08

Paired Robotics release: `0.1.0-rc.38`. This patch fixes the mid-width DataToolbar filter
layout that LK Portal hit on `/github`; no public API changes.

### Fixed

- `Select` keeps its hidden option-width measurement layer in flow (zero height, hidden
  overflow, `max-width: 100%`) instead of absolutely positioned, so the widest option label now
  contributes to the root's max-content width. Flex parents such as the `DataToolbar` filter host
  previously computed an intrinsic width from the trigger text alone, got squeezed next to the
  search field, and then wrapped one `Select` per line once the real minimum width applied.
  Root height, trigger position, and ancestor `scrollWidth` are unchanged.
- `DataToolbar` no longer lets the wide filter host shrink below its controls' intrinsic width.
  Between the narrow breakpoint and the width where search, filters, and sort fit on one line,
  the filter host and the wide control host now wrap as a unit under the search field (the search
  field yields down to its 200px minimum first) instead of stacking individual filters inside a
  squeezed host next to the search field. Wrapped rows inside those hosts use an 8px row gap so
  32px controls do not read as overlapping.

## 0.2.2 - 2026-09-07

Paired Robotics release: `0.1.0-rc.37`. This patch formalizes the `0.2.2-rc.1` through `0.2.2-rc.6` Product
candidates that LK Portal consumed as vendored tarballs between 2026-08-30 and 2026-09-01; their
source was reconstructed from the rc.6 package source maps and re-authored here so the shipped
API has a canonical source, stories, and contracts. No immutable tag, paired Robotics release,
registry publish, consumer re-verification, rollout, or product deployment is attested here.

### Added

- `DataToolbar` gained a `layout` axis (`auto | wide | narrow`, default `auto`). The toolbar is
  now an inline-size container; at or below 767px the search field takes a full row and the
  filters collapse behind an outlined trigger that opens a compact filter `Drawer`. The trigger
  announces `activeFilterCount` (`필터 2`), and `filterLabel`, `filterPanelTitle`, and
  `filterCloseLabel` own the Korean copy. New `sort` and `metadata` slots stay in the toolbar on
  a narrow surface instead of folding into the Drawer, and new `sort`, `metadata`,
  `narrowControls`, and `filterPanel` parts plus a root `data-layout` expose the policy.
  `DataCollectionPanel` forwards its own `layout` to the embedded toolbar.
- `Table` and the `getTableHeaderCellStyle` / `getTableDataCellStyle` helpers accept `size`
  and now set a minimum row height per density (`--lk-table-row-min-height-sm/md` →
  `--component-table-row-min-height-sm/md` → 44px/52px) with `box-sizing: border-box` and
  `vertical-align: middle`, so product-owned native tables match the `Table` renderer row for row.
- `RefreshControl` gained `refreshButtonVariant` (`ghost | plain`, default `ghost`). `plain`
  drops the outline for page and detail headers that already carry their own chrome; the
  accessible name, size, and target are unchanged.

### Changed

- `SideNav` `appearance="brand"` now keeps a persistent selected fill under the current leaf.
  The new generated token `--component-side-nav-brand-active-surface` (`navy-shell-18`, the
  same tone as hover) sits behind the active row, the active label and icon use the primary
  brand foreground instead of the `navy-shell-68` accent, and
  `--component-side-nav-brand-active-hover-surface` moves from `navy-shell-18` to
  `navy-shell-20` so hovering the active row still reads. The collapsed-rail active proxy,
  badge dot, and focus indicator keep `navy-shell-68`; the `default` appearance is unchanged.
- `RefreshControl` renders its refresh action as a square `IconButton` and shows a 16px
  `Spinner` in place of the glyph while `refreshing`, announcing `aria-busy` and
  `aria-disabled` instead of relying on the text `Button` loading state.
- `Drawer` stays mounted through its slide-out transition. While closing it drops
  `aria-modal`, becomes `aria-hidden` and `inert`, ignores scrim and close clicks, and unmounts
  on `transitionend` or the computed transition time; `prefers-reduced-motion: reduce` skips the
  motion. Focus returns to `returnFocusRef` or the recorded invoker as soon as the shell has
  released its background `inert`, without waiting for the visual transition, and an explicit
  focus move by the product during close is respected.

## 0.2.1 - 2026-08-29

Paired Robotics release: `0.1.0-rc.36`. This patch adds an opt-in Drawer close-control
appearance while preserving every existing Drawer and DashboardShell default.

### Added

- `Drawer` now accepts `closeButtonVariant`. On a brand Drawer,
  `closeButtonVariant="plain"` renders an accessible, contrast-safe X without the
  circular `on-dark` chrome; omitted values retain the surface-specific default.
- `DashboardShell` forwards the same opt-in through
  `temporaryNavigationCloseButtonVariant`, allowing a mobile brand navigation drawer
  to choose the minimal close control without reaching into Drawer internals.

## 0.2.0 - 2026-08-28

Paired Robotics release: `0.1.0-rc.35`. The minor bump carries a behavior change of the
existing `Pagination` extended/compact windows (below); registry publish, consumer
re-verification, rollout, and product deployment are attested separately.

### Added

- `Pagination` gained a `block` variant: every page of the current fixed block
  (`blockSize`, default 10) stays clickable and double-chevron commands jump by block,
  following the Korean portal/board convention while keeping first/last pages reachable.
- `Pagination` gained opt-in `showFirstLast` first/last-page jump commands framing the
  single chevrons (`« ‹ 1 2 3 › »`) on every variant except `block`, with
  `firstPageLabel`/`lastPageLabel` accessible names.
- Added adoption contract v2 with a deterministic non-Storybook workflow evidence adapter.
  A hashed clean-clone artifact can now satisfy async and interactive hard triggers when it
  proves production build, workflow smoke, accessibility, theme and viewport coverage,
  representative ready/non-ready states, and immutable spec, runner, and CI inputs.
- `Drawer` gained an `appearance` axis. `appearance="brand"` renders the whole panel chrome
  (surface, title, divider, body, close control) on the navy brand surface, so a mobile shell
  that already uses a dark `TopBar` and a brand `SideNav` no longer breaks its surface at the
  drawer. `DashboardShell` forwards it as `temporaryNavigationAppearance`.
- `TelemetryValue` gained an `orientation` axis. `orientation="horizontal"` places the label and
  value on one line at a supporting-text scale for summary strips that sit beside single-line
  neighbours; `vertical` remains the default KPI tile and its output is unchanged.
- `Icon` reports an unregistered `name` instead of failing silently: a development-only console
  warning with nearest-name suggestions, a visible `blank` placeholder glyph, and a
  `data-icon-missing` attribute for product smoke tests. An absent or empty `name` stays an
  empty box with no warning.
- `UserMenu` exposes `--component-user-menu-label`, `-detail`, `-indicator`, and `-open-surface`
  so a dark host can recolour the trigger without remapping the semantic label scale that the
  menu popover reads from. `SideNav appearance="brand"` publishes them in its footer scope.

### Changed

- `Pagination` extended/compact now render a constant-length page window (11/7 items;
  `siblingCount` default moved from 1 to 3) so page numbers never shift position between
  clicks, every page is listed without ellipses while `count` is within one page of the
  window, and an ellipsis never hides fewer than two pages. `compact` now always keeps the
  first and last pages reachable. Grounded in KRDS pagination guidance (11 items, 7 narrow)
  recorded in `Pagination.prompt.md`. This changes rendered output for existing consumers
  and is the reason this release is `0.2.0` rather than a `0.1.x` patch.
- Contract v1 reports remain pinned historical evidence. Revalidation against v2 requires a
  local v2 report-schema copy, `contractVersion: "2"`, and either existing exact Storybook
  evidence or the new workflow artifact; it does not promote or deploy a consumer automatically.
- Normal source-candidate checks accept the fully hashed published-historical Robotics
  documentation snapshot, while the release-only gate still requires a current paired
  Robotics snapshot before the `0.1.1` tag or package publish.
- `Select` and `FieldAction` resolve their default control height through
  `--component-input-height` instead of the raw `--control-h-md` primitive, so both follow a
  Theme expression profile like every other field control. Under `ops` they now render at 40px
  beside `SearchField` and `Input` rather than staying at 48px.
- `DataToolbar` formats `count` with ko-KR thousands grouping (`3941` renders as `3,941개`).
- `TelemetryValue` renders a dash placeholder (`—`, `–`, `-`) without the display weight and
  strong ink reserved for a real value, and marks it with `data-empty`. The type step is kept so
  a row of tiles stays on one baseline grid.

### Fixed

- `inert` is now applied on React 18 as well as React 19 in `SideNav`, `DashboardShell`,
  `Accordion`, `Collapsible`, `Carousel`, `DockPanel`, and `MessageComposer`. React 18 treats
  `inert={true}` as an unknown attribute and drops it after warning, so collapsed panels,
  off-screen slides, a disabled composer shell, and the shell behind an open temporary-navigation
  drawer all stayed reachable by Tab despite each component documenting the opposite. The value
  is resolved from the running React major; React 19 output is unchanged.
- `UserMenu` danger menu items use the on-light `--color-semantic-status-negative-text` ink that
  `DropdownMenu` already uses, raising contrast on the elevated panel from 3.44:1 to 7.04:1
  (WCAG AA for text). The trigger and popover now satisfy contrast independently, so a dark host
  no longer has to invert the label tokens the popover depends on.

## 0.1.1 - 2026-08-23

Source candidate only. No immutable tag, registry publish, consumer re-verification, rollout,
or product deployment is attested by this section.

The paired Robotics release for `0.1.1` is pending. The current `0.1.0-rc.33` artifact remains
an exact published historical snapshot of `lds-v0.1.0`; a current Robotics snapshot is required
before an immutable `lds-v0.1.1` tag or package publish is allowed.

### Added

- Added semantic provider contract v1, deterministic missing-Theme/variable/version
  diagnostics, and supported Core+Theme, Core+Theme+Product, and
  Core+Theme+Product+Robotics composition fixtures.
- Added the supported Core `brand-authoring`, `component-authoring`, `density`, `headless`,
  and `platform` subpaths with exact runtime, type-consumer, and SSR contracts;
  authority-classified internal deep paths are explicitly denied by the package export map.
- Added one exact-set gate for Product family/public exports, canonical Storybook ownership,
  and the pinned Robotics/LDS3D specialist boundaries.

### Changed

- Migrated Theme/Product off authority-classified Core `internal`/`private` imports and made
  the layer gate block their reintroduction across static, dynamic, type-only, re-export,
  and `require` forms.

## 0.1.0 - 2026-08-23

First stable Core, Theme, and Product package set, paired with
`@lk-design-system/lds-robotics-ui` rc.33.

### Added

- Added exact density ownership for all 208 canonical components and deterministic
  default/ops expression-profile coverage across data, navigation, overlay, light/dark,
  normal-motion, and narrow-viewport states.
- Added durable `0.1.x` support, compatibility, rollback, package-release evidence, and
  consumer-promotion contracts.

### Changed

- Made the HTML-root expression profile authoritative and removed the Web Viz body-level
  workaround while preserving the existing default product output.
- Moved nine domain-neutral primitives to Core; Product root and deep imports remain
  deprecated compatibility re-exports throughout `0.1.x` and cannot be removed before
  `0.2.0`.
- Reduced automated target-size debt from 56 to 14 signatures and expanded the package,
  accessibility, interaction, visual, and isolated-consumer release gates.
- Promoted the fixed Core, Theme, and Product release group to `0.1.0`; Robotics remains
  an independently released satellite with an exact vendored artifact and paired gate.

## 0.1.0-rc.69.31 - 2026-08-23

Paired with `@lk-design-system/lds-robotics-ui` rc.32.

### Added

- Added the durable density and expression-profile contract, exact machine-readable
  coverage for all 208 canonical components, and a 32-capture default/ops visual matrix.
- Added the R3B owner/API decision register, compatibility tests, and stable `0.1.0`
  support, rollback, evidence-schema, and published-release verification contracts.

### Changed

- Made data, navigation, and overlay density profile-aware while preserving default
  product behavior; portalized overlays now inherit the active expression profile.
- Moved nine generic primitives from Product to Core and retained deprecated Product
  root/deep compatibility re-exports for the full `0.1.x` line.
- Reduced automated target-size debt from 56 to 14 signatures, including 24px DataGrid
  checkbox targets, and expanded deterministic accessibility and visual fixtures.
- Made RC/stable package publication select the correct `rc`/`latest` dist-tag and split
  fail-closed post-publish checks into a retryable job for all three packages.
- Updated the existing `brace-expansion` security override from `5.0.8` to `5.0.9`.

## 0.1.0-rc.69.30 - 2026-08-22

Paired with `@lk-design-system/lds-robotics-ui` rc.30.

### Added

- Added a live machine-readable owner authority contract covering package
  exports, internal modules, token groups, Storybook pages, and Product/Robotics
  domain boundaries.
- Added the v2 consumer adoption promotion contract, separate attestation schema,
  stable-capable package release metadata, and positive/negative promotion tests.
- Added the canonical LDS roadmap and documentation lifecycle mapping.

### Changed

- Clarified that Product owns renderer-neutral telemetry, equipment, viewer, and
  editor chrome; Robotics owns robot-specific control, status, and spatial
  navigation semantics; consuming applications retain domain truth and side effects.
- Re-reviewed all 195 Storybook pages and 730 stories, refreshed public story
  taxonomy and descriptions, and regenerated the package documentation inventory.
- Rebaked the paired Robotics documentation snapshot against this LDS release;
  Robotics runtime APIs are unchanged.

## 0.1.0-rc.69.29 - 2026-08-22

Paired with `@lk-design-system/lds-robotics-ui` rc.29.

### Added

- Runtime `default` and `ops` expression profiles through `LdsProvider` and the
  Theme profile contract.
- Product-family, consumer-adoption, visual-matrix, Robotics-readiness, and
  retired-reference verification contracts.

### Changed

- Formalized the Core, Theme, and Product package boundaries while keeping the
  release set lockstep and preserving the external Robotics package boundary.
- Promoted Portal and Web Viz consumer evidence to the current LDS package set.

## 0.1.0-rc.69.28 - 2026-08-17

Paired with `@lk-design-system/lds-robotics-ui` rc.29.

### Changed

- `LineChart` sizes its axis furniture through `--lk-chart-*` hooks instead of
  literals: `--lk-chart-tick-size`, `--lk-chart-axis-title-size`,
  `--lk-chart-reference-label-size`, `--lk-chart-empty-label-size`,
  `--lk-chart-series-stroke`, `--lk-chart-reference-stroke`. Every fallback IS
  the literal it replaces (10px / 10px / 10px / 12px / 2 / 1.5), so product
  screens render byte-identically; a medium with a different reading distance
  re-points them in its own scope. Fifth instance of the medium re-point
  pattern, after Table, table cells, Timeline and Stat.

  The hooks resolve through `style`, not presentation attributes — `var()` is
  substituted in style declarations only, so a presentation attribute carrying
  it would silently keep the initial value.

## 0.1.0-rc.69.27 - 2026-08-17

Paired with `@lk-design-system/lds-robotics-ui` rc.28.

### Added

- `Table` gained `groupKey` — each CONTIGUOUS run of rows sharing the
  value opens with a `<th scope="colgroup">` spanning the table. Scattered
  repeats open a second run instead of being gathered: the caller's row
  order is the report's order, and reordering would rewrite their claim.
  Group rows carry no band — the bands say "data row", and a label is not
  one (`docs/TABLE_MEDIUM_CONTRACT_PROPOSAL.md`).

### Changed

- `Timeline` type now resolves through `--lk-timeline-time/title/desc-*`
  re-point hooks whose fallbacks ARE the product ramp values, so product
  surfaces render byte-identically while a medium that reads farther away
  re-points in its own scope. What a medium moves is rank, not size: the
  stamp stays quieter than the title on both sides of a re-point
  (`docs/TIMELINE_ORIENTATION_PROPOSAL.md`).

Together with rc.69.26's banded Table and horizontal Timeline, these close
the last two upstream gaps that kept the slide satellite hand-rolling its own
table and rail.

## 0.1.0-rc.69.26 - 2026-08-17

Paired with `@lk-design-system/lds-robotics-ui` rc.27.

### Added

- `Table` gained `banded` — every data row on the quietest fill so a wide
  table's label and measures read as one row; never alternating, since a
  stripe over few rows reads as emphasis (Carbon zebra / USWDS striped as
  external grounds, adoption case in `docs/TABLE_MEDIUM_CONTRACT_PROPOSAL.md`).
  Cell padding and type now resolve through `--lk-table-*` re-point hooks
  whose fallbacks are the former literals — product surfaces render
  byte-identically, media that read farther re-point in scope.
- The type ramp gained `display0` (112px/144px) with `.type-display0` —
  the projection rung above the product scale, so projection media resolve
  their hero tier through the ramp instead of deriving it with calc
  (`docs/TYPE_RAMP_DISPLAY0_PROPOSAL.md`).
- `Timeline` gained `orientation="horizontal"` — equal `minmax(0, 1fr)`
  columns, the rail bridging each gap and stopping before the last node;
  `ol`/`time` semantics unchanged (`docs/TIMELINE_ORIENTATION_PROPOSAL.md`).

## 0.1.0-rc.69.25 - 2026-08-16

Paired with `@lk-design-system/lds-robotics-ui` rc.26.

### Added

- lk-design-system-motion gained an agent-neutral AGENTS.md entrypoint
  routing to its lds-motion authoring skill, and the `lds-ui` skill's
  out-of-scope section now names that channel for slide video and
  motion-graphics rendering. Motion stays a vendored application — it is
  an authoring repo, not an installable package, so its push channel
  lives in the repository rather than in a published reference.

## 0.1.0-rc.69.24 - 2026-08-16

Paired with `@lk-design-system/lds-robotics-ui` rc.25.

### Added

- The lds-3d workspace published its package set to GitHub Packages
  (eight packages at 0.1.0-alpha.2, the first published versions), and
  `lds-3d-core` ships `docs/AGENT_SKILL_REFERENCE.md` — the 3D-view rule
  summary. The `lds-ui` skill now routes 3D work there, and the
  `check-adoption` satellite advisory table gains
  `AGENT_SKILL_3D_REFERENCE_MISSING`. Every publishable satellite now
  owns and ships its own skill reference: robotics, slides, and 3d.

## 0.1.0-rc.69.23 - 2026-08-16

Paired with `@lk-design-system/lds-robotics-ui` rc.24.

### Added

- The `lds-ui` skill now routes slides/editorial work to
  `@lk-design-system/lds-slides-ui/docs/AGENT_SKILL_REFERENCE.md`, which the
  slides repository ships from its next release (mirroring the robotics
  pattern), and the `check-adoption` satellite advisory generalizes to one
  table covering robotics and slides. `AGENT_SKILL_STALE` and the
  reference-missing advisories from the same series also land here. `lds-3d`
  and `lds-motion` stay unrouted deliberately: both are private packages no
  consumer can install.

## 0.1.0-rc.69.22 - 2026-08-16

Paired with `@lk-design-system/lds-robotics-ui` rc.23.

### Added

- Agent-skill installation is now an official consumer-setup step in the
  adoption workflow (both install tracks: the `.claude/skills/lds-ui` copy for
  Claude Code and the AGENTS.md routing block for Codex-style agents), and
  `check-adoption` prints an advisory `AGENT_SKILL_MISSING` warning when a
  consumer repository has neither. The warning never fails the check —
  adoption evidence still owns pass/fail.

## 0.1.0-rc.69.21 - 2026-08-16

Paired with `@lk-design-system/lds-robotics-ui` rc.22.

The `lds-v0.1.0-rc.69.20` tag failed its release gate — a concurrently
authored proposal document entered the tag without its documentation-index
link — and was never published. Per the immutability rule the tag was not
moved; this version re-cuts the same content with the index link in place.

### Added

- The `lds-core` package now ships a consumer agent skill at `docs/agent-skills/lds-ui/` (SKILL.md plus copy and anti-pattern references). Component appearance already travels with the packages, but the design contracts only lived in pull-channel docs, so adopters copied looks without rules. The skill loads the decision rules at UI-assembly time: Claude Code copies the directory into `.claude/skills/lds-ui/`, and AGENTS.md-based agents (Codex and others) add the routing block from the skill's install section. The projection, hash, and entrypoint gates own its drift; the manifest exposes it as `entrypoints.agentSkill`.
- The robotics domain rules are owned by the satellite: the skill routes to `@lk-design-system/lds-robotics-ui/docs/domain/AGENT_SKILL_REFERENCE.md` (new in robotics rc.21) instead of embedding a copy that would go stale across satellite releases.

## 0.1.0-rc.69.19 - 2026-08-16

Paired with `@lk-design-system/lds-robotics-ui` rc.20.

### Fixed

- Robotics declared the LDS layers as regular dependencies pinned at `0.1.0-rc.4`, so npm installed a second copy of core and product — 65 versions old, fetched from the registry — nested underneath it, alongside the workspace copies. The pin had been stuck because rc.4 was the newest version the registry held; the rc.69 line only became publishable in rc.69.18, which is what made this alignment possible at all. Nothing was incompatible about the gap: the satellite QA suites pass and the motion render is byte-identical across the jump.
- Pinning a peer to an exact version was itself the deeper fault, and moving Robotics to peer declarations at an exact version would have reproduced it. An exact peer makes npm nest a second copy the moment the host moves one release ahead, and a satellite can never name the release being cut, because it installs LDS from the registry and that version is not published yet — so an exact peer is structurally always one release behind, and being behind is what triggers the nesting. The contract now carries two values instead of one: `version` records what was verified, and `declaredRange` records what the satellite declares. Only peers may widen, and the range must cover the verified version.

### Added

- `semver` is a direct dependency of the conformance package, which now validates `declaredRange` on both sides of the cross-repository contract.

### Added

- `update:release-pins` recalculates the 31 derived release records from two inputs — this repository's version and the Robotics version — and `check:release-pins` runs the same computation read-only, so hand-drift fails a check instead of sitting silent. Previously every release rewrote those records by hand, sha256 values included.
- `report:satellite-pins` records what each satellite pins the LDS layers to. Gaps stay allowed; a report older than the current release version fails `check:satellite-pins`. The contract was already "skipping is fine, silence is not" — this is the part that enforces it.
- `docs/OPERATIONS.md` is the single entry point for running this repository: release recipe, satellite lifecycle, what a red CI means, and how to triage a failing check.

### Changed

- The tag-identity assertion in `check:release-immutability` now runs only under `--tag`. It was in `check:fast`, so every commit after a tag failed by construction and main sat red between releases — which taught readers to skim past red. The release workflow already runs the script as a dedicated `--tag` step, so nothing is less protected; the version-consistency assertions, which are always satisfiable, stay in `check:fast`.
- Two handover tests run by readers with no context found 9 gaps in the motion repository's documentation and 12 gaps plus 11 contradictions in this one. The largest: the release recipe never said where the Robotics repository was or what to do in it, and `HANDOFF.md` claimed "Status: Current" while carrying a month-old picture that `docs/README.md` pointed at as the authority on current state. Current-state authority is now one table in `docs/README.md`, and hand-maintained counts defer to script output.
- `check:docs` asserted that `HANDOFF.md` remain a current-state pointer, which is what had been holding the stale document in its authoritative position — a check enforcing the defect. It now asserts the opposite: that the file declares itself superseded and redirects to `docs/OPERATIONS.md`.

## 0.1.0-rc.69.18 - 2026-08-16

Paired with `@lk-design-system/lds-robotics-ui` rc.18.

### Fixed

- The release gate required `@lk-design-system/lds-robotics-ui` to be present in the registry before this package set could publish, and every tagged release run had been dying there on a 403. It reads as a permissions problem and is not one: the Robotics repository has no publish workflow, so that package has only ever shipped as the vendored tarball pinned by the external surface, and the probe was asking for something that has never existed. The prerequisite came from the compatibility facade declaring Robotics as a runtime dependency — its error text named the compatibility package — and none of core, theme, or product depends on Robotics, so removing the facade removed the thing the gate protected. The vendored artifact is still verified by sha256 in `check:publish-policy` and `check:pack`. This release is the first to exercise the change.

### Changed

- `docs/SYSTEM_PARTITION_REFORM_PLAN.md` records Phases 0 through 3 as complete, including the R4 satellite lifecycle contract. Outside this repository, Phase 3 absorbed `lds-editorial-ui` into `lds-slides-ui` (satellites go from six to four), gave `SlideSurface` a `scale` prop so a caller can own the fit, and took the LDS layers off `file:` dependencies in favour of peer declarations.

## 0.1.0-rc.69.17 - 2026-08-16

Paired with `@lk-design-system/lds-robotics-ui` rc.17, which re-snapshots this
release's Core documentation manifest.

rc.69.16 was tagged but never published: its release run stopped at the package
availability gate, and its commit still carried Storybook and workflow paths
pointing at the deleted compatibility package. Rather than move a tag, this
version supersedes it — `check:release-immutability` requires a bump instead of
reuse, and pairing means the Robotics package re-releases with it.

### Fixed

- `.storybook/main.js` mapped `../packages/compat/docs` in `staticDirs`, so the Storybook build aborted on a missing directory. `check:fast` never builds Storybook, which is why this surfaced only in CI.
- `ci.yml` uploaded six `packages/compat/*` artifact paths, and `release-packages.yml` still ran `npm publish ./packages/compat`. That publish line is what R1-4 actually reduces to, and it sat outside everything the code checks read.

### Breaking

- **`@lk-design-system/design-system-core` (compatibility facade) is removed.** This closes Wave 5 of the package separation plan, which had been open since the Wave 1 split. The facade re-exported Core, Theme, Product, and Robotics under one package name so the pre-split import paths kept working; every consumer has since moved to the owner packages. A scan of lk_portal, lk_vision (and its jetson/nxp/pi variants), lk_deviceops, lk_mlops, lk-chat-bot-gateway, and pet found zero references, run once on 2026-08-15 and again immediately before deletion. Anything still importing it should map the root and layer subpaths to the owner package and `components/*` to the same path on that owner.
- Workspace packages are now ESM-only across the board. CommonJS output existed solely for the facade, so `tsup.workspace.config.ts` no longer builds a second format, and the consumer matrix no longer reports a `cjs` check — it verifies ESM, deep-import identity, and SSR against the real packages instead.

### Changed

- Checks that were written around the facade now target the owner packages directly: the consumer smoke app, the packed-artifact static subpath smoke (now anchored on Core, which packs the same resource kinds), the two WDS rendered-style measurements, and the React 18/19 consumer type contract. The type contract lost its facade-only cases; deep-import coverage survives through `@lk-design-system/lds-core/components/buttons/Button`.
- The consumer matrix took the Robotics version from the facade's dependency range. That range is gone, so it now reads `ROBOTICS_EXTERNAL_SURFACE.json` for the repository-side check and the locked package set for the installed-package check.

### Note

`scripts/check-package-artifact.mjs` and the three `*:pack:baseline` scripts only ever verified the aggregate package, so they are now dead. They are deliberately left in place: `check:package-migration` asserts their presence as part of the Wave 0 provenance chain, and retiring them means changing that historical evidence model, which is a separate decision.

## 0.1.0-rc.69.15 - 2026-08-15

- Public Storybook copy: the Wizard accessibility guide named `docs/GUIDED_CREATION_PATTERN.md` as the owner of the multi-step form composition rules, which `check:storybook-public` rejects under both its repository-path and repository-filename rules. This had been failing on `main` since at least rc.69.7, and because it sits in `check:storybook-ci` it also hid `check:a11y` and `check:visual-regression` — neither had run for days. Fixed at the publication boundary in `publicGuideText()`, matching the existing substitutions for `PROSESURFACEPROPOSAL.md`, `tokens/focus.css`, and `TOKENGOVERNANCE.md`, so the prompt keeps the exact path for maintainers and only the public sentence loses it. The two hidden checks pass: a11y clean, and all 41 visual smoke screenshots within tolerance (max 0.054%).
- `check:consumer-toolchain` (new): verifies the two consumer axes `check:workspace-consumer` does not cover — TypeScript resolution against the shipped `.d.ts` with `skipLibCheck` off, and a webpack build, whose resolution conventions differ from the Vite/esbuild family. It also statically forbids `file:` dependencies in publishable packages, since `npm pack` strips `*.tgz` and such a reference is guaranteed to break a consumer install. The consumer project is created outside the repository so Node cannot resolve up into the workspace. Wired into the `design-system` CI job; core, theme, and product all pass.

## 0.1.0-rc.69.14 - 2026-08-15

- Collection panel fixture: the project table stacked the updated-at timestamp under the project name even though the toolbar sorts by 최근 변경순 — the sort key was not visible as a column, so the sort result could not be verified by eye, and the stacked line was also what pushed the row to 76.9px. The timestamp now has its own right-hand column with per-project values that actually match the sort; the key stays under the name because it identifies the same subject rather than comparing rows. The narrow compact list keeps stacking, which is correct there.
- `Table` prompt: sharpened the existing one-attribute-per-column rule with the criterion behind this fix — identifiers may stack under the name, comparable/sortable attributes get their own column, toolbar sort keys must be visible as columns, narrow lists are exempt, and header-click sorting means choosing DataGrid instead.

## 0.1.0-rc.69.13 - 2026-08-15

- `DataCollectionPanel`: added a public density comparison in panel context. The Table-level story added in rc.69.12 shows the two densities in isolation; this one shows what they do inside the real composition, where the toolbar and pagination stay put and only the rows tighten. The play pins that boundary: chrome height is unchanged, the column header shrinks with the body because it shares the same cell padding, and the whole panel therefore differs by (header + rows) x 8px.

## 0.1.0-rc.69.12 - 2026-08-15

- `Table`: added a public density comparison story. The `size` prop already offered `sm` and `md`, but nothing in Storybook rendered `sm`, so consumers had to read the source to learn the option existed. The story places both densities side by side and pins the contract: `sm` trims only cell padding (14/16px to 10/12px), which is exactly 8px per row, and never changes the body font size.

## 0.1.0-rc.69.11 - 2026-08-15

- Story fix: the selection-preservation play typed its query with `userEvent.type`, which does not land reliably on a controlled `SearchField`, so the story shipped red in rc.69.9. It now drives the query with `fireEvent.change`, the same approach the repo already uses for controlled inputs. The demo also clamps its page index to at least 1 so a pagination callback cannot select an empty slice.

## 0.1.0-rc.69.10 - 2026-08-15

- Story fix: the narrow list in the shared-selection story used a bare native checkbox, which rendered in the browser's default accent instead of the LDS treatment. It now uses `Checkbox`, so both representations in that story read as one system.

## 0.1.0-rc.69.9 - 2026-08-15

Closes the last two issue #49 verification gaps with existing public APIs. No new component or API surface.

- `DataGrid`: hidden story proving that a controlled `selectionModel` survives search and paging at 30-row scale — two rows selected on different pages stay in the model after a query hides both, and render checked again when the query clears.
- `DataCollectionPanel`: hidden story proving that one controlled `selectionModel` drives a wide `DataGrid` and a narrow product-authored list through the same `getRowId`, in both directions, and that the compact representation owns its own `role="status"` selection count (silent at zero, `N개 선택됨` thereafter). The panel keeps owning layout only — no selection API was added to it.
- `SELECTABLE_COLLECTION_PATTERN.md`: replaced the two recorded gaps with the stories that now cover them, and restated compact live-count ownership as a product responsibility rather than a missing contract.

## 0.1.0-rc.69.8 - 2026-08-15

Closes the verification gaps left open by the issue #49 acceptance criteria. No component or public API change — evidence and documentation only.

- `DescriptionList`: added a hidden check-answers story proving the value contract — `dl/dt/dd` reading order, a unique accessible name per change action (`보고서 유형 변경`, not a bare `변경`), omission of conditional rows with no placeholder, and long Korean values wrapping instead of colliding with their action at 320px.
- `Wizard`: added a hidden story proving the review-return contract — a change action returns to the step that owns the answer, focus lands on that step heading, the entered value survives the round trip, and the edited value shows on the review step. Recorded that the wizard only moves focus for wizard-initiated transitions, so product-driven jumps own their own focus. The 개요 story now also asserts footer DOM/tab order.
- Verified 200% zoom via the 640×400 viewport equivalent (1280 at 200%) and recorded the method in the acceptance matrix; previously the docs claimed the axis without a verification path.
- Corrected `SELECTABLE_COLLECTION_PATTERN.md`: the 128-result selection evidence lives in the `DataToolbar` overview story, not `DataGrid`, and the 30-item selection-preservation and wide/narrow shared-selection paths are now recorded as genuine gaps rather than implied coverage.

## 0.1.0-rc.69.7 - 2026-08-15

Release candidate that closes issue #49 (guided-creation composition contracts), fixes two long-standing generator/runtime bugs recovered from the preserved `codex/local-main-preservation-20260812` line, and refreshes the vendored Robotics prerequisite.

- `Wizard`: `onBeforeStepChange` sync/async transition guard with `pending` state, `footer` render-function form (`WizardFooterContext`), post-transition focus handoff to the step content region, and a documented layout contract (indicator → step heading → content → footer). Default footer buttons now render as LDS `Button` instead of hand-styled 44px controls.
- `Steps`: `labelPolicy` (`'always' | 'current-only' | 'none'`) for narrow layouts, keeping sr-only labels regardless of policy.
- Added `docs/GUIDED_CREATION_PATTERN.md`, `docs/SELECTABLE_COLLECTION_PATTERN.md`, `docs/CHECK_ANSWERS_PATTERN.md`.
- Fixed `Spinner` (Brand): the ROBOTICS wave amplitude ignored per-glyph matrix scale and moved the ROBOTICS letters by ~0.05px instead of the intended 3.2px, reading as frozen.
- Fixed `scripts/generate-brand-assets.mjs`: taught the generator to emit `LK_MARK_CONSTRUCTION`, so `npm run generate:brand` no longer deletes the block that `components/brand/lk-logo-paths.js` carries.
- Fixed `tokens/grid.css`: `.lk-col` spans now clamp to `min(--col-span*, --grid-columns)` so an oversized span can no longer overflow the grid.
- Added `docs/BENCHMARK_SEED_DESIGN.md`.
- Absorbed `codex/local-main-preservation-20260812` (337 commits, no common ancestor) with a tree-preserving `-s ours` merge after a full audit found its remaining substance already superseded on `main`.
- The release includes the externally published Robotics UI prerequisite at `0.1.0-rc.7` (docs-snapshot-only promotion; no component/story code changed) and is identified by the immutable tag `lds-v0.1.0-rc.69.7`.

## 0.1.0-rc.69.6 - 2026-08-11

Release candidate for the LDS package set after refreshing generated package surfaces and the canonical ProductLockup/SideNav documentation. The release includes the externally published Robotics UI prerequisite at `0.1.0-rc.5` and is identified by the immutable tag `lds-v0.1.0-rc.69.6`.

## 0.1.0-rc.67.1 - 2026-08-09

Interim vendor drop from branch `chat-message-identity-actions` (built on rc.67 HEAD `6fea1752`, excluding the concurrent uncommitted worktree changes). Fold into the next full rc when the release line settles.

### Added

- `ConversationMessage identityVisibility="hidden"`: 정렬과 fill이 이미 화자를 말하는 표면(2자 대화의 outbound solid primary bubble 등)에서 작성자 행을 시각적으로만 숨깁니다. 접근 가능한 이름(author + 역할명)은 유지되고, grouped `middle | last`의 기존 숨김 동작은 그대로입니다.
- `ConversationMessage messageActionsVisibility="on-demand"`: 액션바를 opacity 0으로 쉬게 하고 hover 또는 focus-within에서 드러냅니다. 레이아웃 행과 접근성 트리는 유지되어 reflow가 없고, hover가 없는 coarse pointer와 실패 턴의 retry 바에는 적용되지 않습니다.

## 0.4.17 - 2026-12-09

Paired Robotics release: `0.1.0-rc.53` (unchanged).

- 기업 표기형의 `주식회사 엘케이로보틱스`를 Noto Sans KR ExtraBold 800 v2.004-H2, 자간 0.105em, 균일 스케일로 규정했습니다. 원본 가변 TTF·라이선스 해시와 `wght=800` 글리프·배치 골든 메트릭을 생성기에서 검증하고 기업 표기형 최소 디지털 크기를 160px로 고정합니다.

Repository-wide accessibility and convention sweep across the Core (55 areas) and Product (69 areas) layers, audited against WAI-ARIA APG, WCAG 2.2, and current industry systems, with every fix pinned by a hidden contract story. 481 stories are Axe-clean with 262 play contracts.

### Added

- 재현 가능한 LK ROBOTICS 로고 제작 규정을 추가했습니다. `ROBOTICS`는 해시로 고정한 Montserrat ExtraBold 800 v7.222와 기본 커닝·자간 0·균일 스케일에서 path로 생성하며, `check:brand`가 글꼴·라이선스·15개 배치용 SVG와 1개 시각 기준판(총 16개 생성 SVG)·런타임 윤곽의 드리프트를 차단합니다. 시각 기준판과 construction manifest는 package에 배포하지 않습니다.
- LK 심볼 geometry v1.0의 정규화 비율, 보호 여백, variant 선택, 최소 크기, 배경·단색·금지 사용, 공동 브랜딩, 인쇄 proof와 변경 승인 절차를 `docs/brand`의 브랜드 표준과 기계 판독 governance record로 고정했습니다. 별도 small-use redraw와 공식 CMYK/Pantone은 근거가 생기기 전까지 미승인 상태로 유지합니다.
- 같은 정본 SVG와 SHA-256에서 Figma 수동 import 명세, iOS vector imageset, Android fixed-color VectorDrawable, Web integrity manifest를 만드는 결정적 플랫폼 자산 계약을 추가했습니다. 이 계약은 live sync, 실제 제품 채택 또는 스토어 승인을 주장하지 않습니다.
- LK Web Viz, LK Control Full Daedeok, LK Context Hub의 실제 로고 소비 source를 commit·blob SHA로 고정하는 `check:brand-products`를 추가했습니다. Web Viz와 Control은 migration required, Context Hub의 `Lockup` 20px 합성은 contract-compatible이지만 최신 package upgrade가 필요합니다.
- 승인 제품 워드마크 `PORTAL`과 `Lockup variant="portal"`을 추가했습니다. 회사 워드마크와 같은 고정 글꼴·제작 규정·대문자 문법을 쓰고, 마크와의 간격만 `0.35X`입니다(`inline`의 `0.2X`는 20px 렌더에서 K 사선과 P가 붙어 한 단어로 읽혔습니다). 최소 크기 보정·intrinsic width·viewBox 검증은 회사 변형과 같은 계약을 받으며, 생성 출력 계약에 `portalInstances` 축이 추가되어 제품 워드마크가 회사 자산으로 새지 않도록 모든 출력이 명시적으로 0을 주장합니다.
- `AutoComplete startIcon`으로 컨트롤 앞에 아이콘을 놓을 수 있습니다. `SearchField`가 이미 쓰는 `startIcon` 슬롯과 같은 자리이며, 값이 채워져 `placeholder`가 사라진 뒤에도 그 칸이 목록을 뒤진다는 사실을 남깁니다. 기본값은 없으므로 기존 화면은 그대로입니다.
- `DataToolbar.filters` render context: `filters={({ size }) => ...}`가 검색과 같은 `sm`/`md` field control 밀도를 전달하며 기존 ReactNode 슬롯은 호환됩니다.
- `DashboardShell`에 계층형 좁은 화면 탐색을 위한 controlled `temporaryNavigation` Drawer 계약을 추가했습니다. 공용 modal 엔진의 스크림·focus containment·Escape·복원·scroll lock을 재사용하고 열린 동안 셸 배경을 `inert` 처리합니다.
- `SideNav autoExpandActiveGroup={false}`로 활성 route 표시와 disclosure 자동 펼침을 분리할 수 있습니다. 기본값 `true`는 기존 동작을 보존합니다.
- `SideNav appearance="brand"`을 추가했습니다. 브랜드 네이비(`--color-semantic-brand-surface`, `#05132B`) 평면 셸과 rest·hover·active·pressed·focus 색 역할을 컴포넌트 토큰으로 제공하며, 기존 `default` 외형과 `surface` geometry·ARIA 동작은 그대로입니다. 셸 표면에 그라데이션을 쓰지 않으므로 표면 색 변화가 상태 신호의 색 예산을 잠식하지 않고, 로고 자산이 설계된 네이비와 같은 값이라 화이트 lockup이 그대로 올라갑니다.
- `StatusIndicator` Core 컴포넌트: 실시간 가용성·연결·freshness를 6px semantic dot과 필수 visible label로 표시하며, 실제 변화 중인 신호에만 reduced-motion-safe `pulse`를 명시합니다.
- `RecordHeader` Product Extension for person, robot, order, and other record identity: optional visual, required record title, badge, description, details, actions, composable heading level, and 320px action reflow.
- Scroll-surface governance: `check:scroll-surfaces` enforces the native default, standardized compact opt-in, forced-colors fallback, and explicit reasons for the only hidden-scrollbar exceptions; Storybook Axe now includes `scrollable-region-focusable`.
- Cross-repository contract governance for the editor/viz/robotics seam: `check:robotics-contract-drift` compares this repository's `.prompt.md` contracts against the implementations in the external Robotics repository (ratcheted via `docs/references/robotics/CONTRACT_DRIFT_BASELINE.json`), and `check:robotics-semantics` resolves type/story paths across both checkouts instead of failing on the split.
- `Table` semantics: `caption`, `tableLabel`, `tableLabelledBy`, `rowHeaderKey` (renders `<th scope="row">` at unchanged pixels), and `getRowId`. Column headers always carry `scope="col"`.
- Form autofill contracts: `PasswordInput autoComplete` (default `current-password`) with Caps Lock warning (`capsLockLabel`), spell-check/auto-correct suppression, and re-masking on form submit; `PinInput autoComplete` (default `one-time-code`) with full-code distribution across cells, `charset` filtering, `invalid`, and Arrow/Home/End cell navigation.
- `NumberField label/helper/error/invalid/fieldStyle` via the shared field metadata engine, plus a draft-edit model: typing may hold out-of-range values and clamping happens on commit (blur/Enter/steppers).
- `Calendar` Shift+PageUp/PageDown year navigation; `DatePicker invalid` (trigger `aria-invalid` + negative border) and focus-out close; `DateRangeField` feeds the start date as the end calendar's `minDate`.
- `Carousel` APG contract: `role="region"` + `aria-roledescription="carousel"`, per-slide `group`/`slide` roles with "N / 전체" labels, offscreen slides removed from the tab order via `inert`, opt-in `autoPlay` with a pause control and hover/focus suspension, and Korean control labels (all overridable).
- `Lightbox` slide announcements through a persistent polite region, visible position indicator, Korean `closeLabel`/`previousLabel`/`nextLabel`/`positionLabel`, and controls that stay mounted (`aria-disabled`) while an image loads.
- `LogViewer` follow-mode announcements (`announceNewLines`): only newly arrived lines are announced while tailing, the virtualized container is keyboard-scrollable with an accessible name, and copy results are announced.
- `Rating` rewrite: interactive mode is an APG slider (single tab stop, Arrow/Home/End, `aria-valuetext` "5점 만점에 N점"), read-only mode is `role="img"` named by its value, with `label`/`valueText` props. Fractional values fill by floor instead of rounding a 4.5 up to five stars.
- `ColorSwatch` rewrite as a `radiogroup`: roving tabindex, four-direction Arrow navigation, per-option labels/disabled, and a non-color selection cue (check glyph + halo) closing the WCAG 1.4.1 gap.
- `ChecklistItem stateLabel` (visually hidden 포함/제외 text) and `as` for list semantics; `SpecRow` renders `dl`/`dt`/`dd` with a `grouped` mode for composed spec tables.
- `FeatureCard`/`NewsCard`/`ProductCard` inherit the Card improvements: real headings with `headingLevel`, keyboard activation for interactive cards, links named by their headline instead of the full card text, and focus-visible affordances matching hover.
- `ResourceState headingLevel` (ChartFrame passes its own level + 1); `Fab type`; `TimePicker` labelled group; `WheelPicker` type-ahead and settle-commit (one commit per drum stop instead of per scroll frame); `IconPicker` grid-aware 2D keyboard movement with a single tab stop; `PropertyField`/`InputGroup` label and describedby wiring with consumer `onChange` passthrough.
- 44 hidden contract stories pinning the keyboard/ARIA/live-region contracts above; inventory grew to 481 implementation stories (public surface unchanged at 335).
### Fixed

- 브랜드 SVG `viewBox` 직렬화가 `Array.map`의 index를 소수점 정밀도로 잘못 전달해 일부 좌표를 반올림하던 문제를 고쳤습니다. mark·favicon까지 단일 생성기 inventory에 포함하고 모든 path가 viewBox 안에 있는지 검증해 inline 로크업의 잘림·overflow 회귀를 차단합니다.
- `SideNav`의 접힌 레일 행이 38px, 펼친 행이 44px이고 브랜드 아래 패딩도 10/18px로 달라 overlay peek 때 목적지가 세로로 이동하던 문제를 고쳤습니다. 두 상태는 44px 행과 같은 브랜드 아래 패딩을 공유합니다.
- `DataToolbar size="md"`가 48px field형 필터 옆 검색만 40px로 축소하던 문제를 고쳤습니다. 기본 검색은 다시 48px field 척도를 사용하고 `filters` render context로 같은 밀도를 전달합니다.
- `Calendar` could not leave the selected month: the view snapped back on every render, disabling previous/next, PageUp/PageDown, and month-boundary arrows (also through `DatePicker`). The displayed month is now owned by user navigation, and the header buttons keep focus so they can be pressed repeatedly.
- `CopyButton` reported "복사됨" even when the clipboard write failed; failures now render and announce a distinct error state through an always-mounted status region.
- `HoverCard` could not be dismissed with Escape: restoring focus to the trigger re-fired the open-on-focus rule and reopened the card. The shared dismiss engine now latches the trigger until focus actually leaves, which also hardens `Tooltip` and `Popover`.
- `ProgressBar` and `CircularProgress` ignored `prefers-reduced-motion` because the sweep/rotation is an inline style; the override now declares `animation: none !important` (same fix Skeleton/Spinner received).
- `TreePicker` regression from the native Checkbox rewrite (`aria-hidden` around a focusable input): the row indicator is now a purely decorative element that replicates the Checkbox visuals, so no form control exists inside the tree.
- `NumberField` clamped on every keystroke (typing 25 under max 20 or clearing the field was impossible) and remounted its steppers on each render, dropping focus mid-interaction.
- `Tooltip` bubbles no longer grow a scrollbar at their preferred size, and the arrow stays attached to the bubble edge while leaning toward the trigger when an edge-aligned bubble is shorter than its target (`check:tooltip-alignment` now guards attachment per axis).
- `PageHeader` pushed its actions below the description on ordinary desktop panes; the title-row wrap threshold dropped from 32rem to 18rem so page actions stay title-aligned until genuinely narrow layouts.
- Conditionally mounted live regions across `DataExportAction`, `FilterBar`, `SavedViewControl`, `MessageComposer`, `MessageFeed`, and `CommandPalette` are now persistently mounted so assistive technology hears every transition; `CommandPalette` also moved "결과 없음" out of the listbox (axe `aria-required-children`) and gained two-stage Escape (clear query, then close).
- End-of-range focus loss when a control disables itself after activation: `ReorderList` move buttons, `DataExportAction` export, `FileBrowser` up-navigation, and the `MessageComposer` stop control keep or hand off focus instead of dropping to `<body>`.
- Core-layer sweep: `Checkbox`/`Switch` are native inputs wrapped in labels (pixel-identical), `Dimmer` makes covered content `inert`, `Alert` exposes `alertdialog`, `Toast`/`Snackbar` use persistent live regions with duration/pause contracts, `DropdownMenu` drill re-entry no longer loses the first keystroke and typeahead accumulates multi-character queries, `Icon` is decorative by default, `ContentBadge` solid fills meet AA via status text tokens, and `IconPicker`'s empty-state text meets contrast (was 1.67:1).

### Changed

- `ProductLockup compact`와 full이 서로 다른 SVG를 교체하지 않고 같은 LK path를 유지한 채 viewport 폭만 전환합니다. SideNav가 단일 브랜드 tree를 받으면 브랜드 전체 swap animation을 생략해, LK는 고정되고 제품명만 오른쪽으로 reveal/conceal 됩니다. 전환은 `prefers-reduced-motion`에서 즉시 완료됩니다.
- 고정 `Lockup variant="portal"` 정본을 모브랜드 우선 Montserrat SemiBold 600으로 갱신하고 `ProductLockup product="portal"`과 path·transform·viewBox를 동기화했습니다. 공개 API와 LK 심볼 geometry v1.0은 유지되며 브랜드 construction은 v5, 로고 표준은 v2.0.0으로 올라갑니다.
- LK 심볼은 기존 커스텀 벡터를 유지하고 `ROBOTICS`는 규정된 Montserrat ExtraBold 800 아웃라인으로 교체했습니다. 모든 사각·stacked·inline·banner 자산과 React `Lockup`/`Spinner`가 같은 생성 원본을 공유하며, UI 본문 글꼴은 Pretendard로 유지합니다.
- `Lockup`은 variant별 정책 최소 높이, 실제 `viewBox` 기반 intrinsic width, 비율을 유지하는 반응형 축소를 적용합니다. 제약된 검정 단색 출력은 기존 `tone="current"`와 명시적 `color="#000000"` 조합으로 표현합니다. 좁은 슬롯에서는 overflow 대신 함께 축소되므로, 생성된 최소 슬롯 폭 계약을 확보하거나 `inline`/`stacked`에서 `mark`로 전환해야 합니다. 유효하지 않은 variant fallback은 진단 metadata로 노출됩니다.
- `StatusBadge`는 dot과 pulse를 제거하고 20px soft semantic pill + 명시적 상태 라벨로 재설계했습니다. 진행·마감·게시·검토 같은 lifecycle/result 상태는 StatusBadge가, 실시간 연결 신호는 StatusIndicator가 소유합니다.
- `PageHeader` is now limited to page context and task actions; record/profile identity moved to `RecordHeader` and the former `avatar` prop was removed.
- `ScrollArea` now preserves the OS/browser scrollbar by default, exposes `scrollbar="compact"` only for constrained surfaces, reserves a stable gutter by default, and no longer injects a hard-coded 7px WebKit scrollbar. Shared scroll consumers use the same contract; SideNav, Tabs, and Category no longer hide overflow indicators.
- `ResourceState messageVariant` now defaults to `standalone`, so a preserved-data message rendered outside a card or panel keeps its own perimeter and radius. Container compositions must opt into `messageVariant="embedded"`; `ChartFrame` and the Resource State card examples do so explicitly.
- `BrandLogo` is decorative by default and exposes `role="img"` only with an explicit `aria-label`/`title`, eliminating double announcements such as "google logo Google로 계속하기" in `SocialButton`.
- `ButtonGroup` no longer injects the generic default group name '보기 또는 모드 선택'; missing names warn in development builds.
- `Meter` exposes `role="meter"` with values in the caller's units, and threshold bands announce and render a word (위험/주의/양호, overridable) instead of relying on color alone.
- `SpeedDial` renders trigger-then-actions in DOM order (visual stacking unchanged via `column-reverse`) and restores focus to the trigger on Escape or action activation.
- `Bubble` is scoped to non-conversational annotations; chat surfaces belong to `ConversationMessage`/`MessageFeed`.
- Visual baselines updated for the intended changes only: dashboard-shell header (Korean eyebrow + RefreshControl + change tone), card titles as real headings, the new ActionArea sticky-footer tile, tooltip arrows now attached, and ColorSwatch selection checks. Checkbox/Switch scenes are pixel-identical to their pre-rewrite baselines.

### Migration

- `StatusBadge pulse` 사용은 `StatusIndicator pulse`로 옮기세요. 단순 `StatusBadge tone` 사용은 API 변경 없이 새 tinted presentation을 받으며, 실시간 가용성·연결·freshness만 StatusIndicator로 교체합니다.
- Replace `PageHeader avatar={...}` profile or record compositions with `RecordHeader visual={...}`; move verification/status to `badge`, profile stats to `details`, and keep page breadcrumb/context in a separate `PageHeader` only when the screen needs both.
- `ResourceState`: add `messageVariant="embedded"` when the component is intentionally flush with a parent card or panel. No change is needed for independent placements; they now receive the safer `standalone` presentation by default.
- `BrandLogo`: pass `aria-label` (or `title`) where the logo itself is the information; compositions like `SocialButton` need no change.
- `ButtonGroup`: provide a purpose-specific `aria-label`; the silent generic default is gone.
- `Meter` consumers targeting `role="progressbar"` should target `role="meter"`; `aria-valuenow` is now in caller units rather than a 0–100 projection.
- `Rating` interactive usages render a slider control; keyboard and announcement behavior is new, `value` semantics are unchanged, and half-star rendering was never real — floor fill is now explicit.
- `Bubble` chat usages should move to `ConversationMessage`/`MessageFeed`.

## 0.1.0-rc.69.5 - 2026-08-10

### Changed

- 쉬는 카드의 그림자를 오버레이 등급에서 내렸다. `Card`의 기본 rest를 `md`(`0 16px 40px`)에서 새 `xs`(`0 2px 4px`)로, `interactive` hover를 `lg`에서 `md`로 옮기고 `FeatureCard`의 하드코딩 값도 `xs`로 맞췄다. `NewsCard`·`ListingCard`가 이미 쓰던 rest=`xs` / lift=`md` 규칙과 같아진다. `md`는 Tooltip·Combobox 드롭다운·Fab이 쓰는 부유 요소 등급이라 놓여 있는 표면의 평상시 값으로 부적합했다. 토큰 값 자체는 바꾸지 않았으므로 오버레이 계열은 그대로다.

### Added

- `--component-card-shadow-xs`(= `--shadow-xs`)와 `Card`의 `elevation="xs"`.

## 0.1.0-rc.69.4 - 2026-08-10

### Added

- `FeatureCard tone="moss"`를 추가했다. `steel`(#336CA1)은 `signal`(#3878B3)과 같은 파랑 계열이라 카드 셋 이상을 나란히 두고 색으로 구분할 때 사실상 한 색으로 읽힌다. `amber`와 같은 파생 규칙(accent 전경 + 전경색 14% 틴트 배경)으로 초록 색상축을 제공한다.

### Changed

- 승인 제품 워드마크를 title-case `Portal`에서 대문자 `PORTAL`로 바꾸고, LK 심볼과의 간격을 심볼 보이는 폭의 0.2배에서 0.35배로 넓혔다. 회사 락업(`LK ROBOTICS`)과 대소문자 문법을 맞추고, 20px 사이드바 렌더에서 0.2배(약 3.8px)일 때 K 사선과 P가 붙어 한 단어로 읽히던 문제를 해소한다. 글리프 핀과 잉크 경계는 대문자 기준으로 갱신했다.

## 0.1.0-rc.69.3 - 2026-08-10

### Changed

- `ConversationMessage`의 quick action·retry 아이콘 평시 톤을 label-normal에서 `label-alternative`(같은 컴포넌트의 메타 아이콘 톤)로 낮췄다. 본문과 같은 진한 톤은 읽기 흐름과 경쟁한다(ChatGPT·Claude의 muted 액션 관례). pressed 상태를 갖는 `ToggleIcon` 액션은 자체 팔레트를 유지한다.

## 0.1.0-rc.69.2 - 2026-08-10

### Added

- `ListCell selectedPresentation="tint"`: 체크·액센트 없이 중립 fill만 지속시키는 selected 표시 값. 기본 `accent-check`(WDS 선택 패턴)는 "여럿 중 하나 고름"의 시맨틱이라, 대화 목록·내비게이션처럼 "지금 열려 있는 항목"을 표시하는 목록에서는 체크가 선택 과업으로 오독된다. aria/키보드 계약은 변하지 않는다.

## 0.1.0-rc.69.1 - 2026-08-10

### Changed

- `MessageFeed` comfortable 밀도의 세로 viewport 패딩을 12px에서 24px(`--space-6`)로 올렸다. comfortable은 읽기 밀도인데 세로 인셋만 임베드 패널 값에 머물러, 전체 높이 표면에서 첫 턴이 창 상단에 붙었다. compact(8px)는 그대로다.

## 0.1.0-rc.69 - 2026-08-10

### Added

- `ConversationMessage`, `MessageFeed`, `MessageComposer`에 기본 렌더링을 보존하는 additive `density="compact"` 축을 추가했습니다. 좁은 대화 패널은 24px avatar slot, 16px message gap, 40px 한 줄 작성기를 사용할 수 있으며 typography, DOM/ARIA, 32px primary action은 유지됩니다.
- `Popover`와 `DropdownMenu`에 `collisionBoundary`/`collisionPadding`을 추가했습니다. owner-document Portal은 그대로 사용하면서 viewport와 지정 container의 교집합 안에서 flip, shift, max width/height를 계산합니다.
- 460px, 360px, 296px의 짧은 대화 열에서 추가·출처 메뉴, 읽기 전용 안내, 응답 방식 설정을 실제로 여닫는 Storybook 조합과 키보드·focus return·reflow 계약을 추가했습니다.

### Fixed

- compact `MessageComposer`의 32px utility·send/stop action radius를 12px로 맞춰 16px shell 안쪽 모서리 마감을 일관되게 했습니다. comfortable의 기존 8px primary radius는 변하지 않습니다.
- 지정한 `collisionBoundary` 안에서 세로 스크롤바가 생긴 Popover·DropdownMenu의 위치 계산이 콘텐츠 폭을 외곽 폭으로 오인해 우측 여백을 침범하던 문제를 고쳤습니다. 실제 border-box와 scrollbar gutter를 포함해 padded boundary 안에 유지합니다.

## 0.1.0-rc.68.2 - 2026-08-09

### Added

- `Select render="chip-trigger"`: 트리거 전체를 보더 없는 단일 알약(칩)으로 그리는 표시 값. 기존 `chip`(선택 값을 트리거 안 캡슐로 강조)과 달리 인풋 크롬과 캡슐이 겹치는 이중 표면을 만들지 않으며, 작성창 동작 띠처럼 폼 필드가 아닌 자리의 옵션 컨트롤용이다. 포커스 링·invalid 보더·키보드/ARIA 계약은 기존 필드와 동일하다.

## 0.1.0-rc.68.1 - 2026-08-09

### Added

- `ConversationMessage identityVisibility="hidden"`: 정렬과 fill이 이미 화자를 말하는 표면(2자 대화의 outbound solid primary bubble 등)에서 작성자 행을 시각적으로만 숨깁니다. 접근 가능한 이름(author + 역할명)은 유지되고, grouped `middle | last`의 기존 숨김 동작은 그대로입니다.
- `ConversationMessage messageActionsVisibility="on-demand"`: 액션바를 opacity 0으로 쉬게 하고 hover 또는 focus-within에서 드러냅니다. 레이아웃 행과 접근성 트리는 유지되어 reflow가 없고, hover가 없는 coarse pointer와 실패 턴의 retry 바에는 적용되지 않습니다.

## 0.1.0-rc.68 - 2026-08-09

### Added

- `DrawerSection` provides a semantic Drawer-body subsection with a required title, optional description and actions, configurable heading level, optional divider, and density-aware section rhythm.

### Changed

- Drawer body now establishes an internal, bounded density scope. With `density="compact"`, eligible `Input`, `Select`, `Textarea`, `Checkbox`/`CheckboxGroup`, `Radio`/`RadioGroup`, `ChoiceCard`, `Callout`, `FileUpload`, and `SecretField` descendants resolve their existing compact axis when the corresponding prop is omitted; explicit `size`, `padding`, or `density` always wins, and `comfortable` output remains unchanged.
- The scope does not reach Drawer header or footer chrome. `Button` does not consume inherited density and `LdsProvider` gains no density setting, so the close control and footer actions keep their established target and `md` sizing.

### Fixed

- `Radio` keeps a minimum 24×24 CSS px native pointer target at compact density without enlarging its visual glyph, matching the existing Checkbox target contract.

## 0.1.0-rc.67 - 2026-08-09

### Added

- `Card density="compact"` adds an opt-in 16px desktop information surface with tighter internal spacing while preserving `comfortable` as the default, explicit `padding` precedence, the existing mobile platform contract, typography, semantics, and interaction.
- `FeatureCard density="compact"` adds an opt-in launcher density with 16px boxed padding, 12px group spacing, a 40px icon tile, and unchanged title/body typography.
- `RecordHeader size="sm"` adds a compact record-identity header aligned with the existing small `PageHeader` scale while preserving heading level, description/details typography, DOM order, and actions.

## 0.1.0-rc.66 - 2026-08-09

### Added

- `Drawer density="compact"` adds an explicit product-form density for tighter header, body, and footer chrome while keeping `comfortable` as the backward-compatible default. Child control sizes remain application-owned.

### Fixed

- `ChoiceCard padding` now applies to the selectable presentation as documented, and its title and description use explicit line-height utilities so overlay typography cannot inflate card geometry.

## 0.1.0-rc.65 - 2026-08-09

### Fixed

- `model` 아이콘을 Material Symbols `deployed_code`의 FILL=0 원본으로 교체했습니다. 획 두께 2.25 · 잉크 26.8%로 base 외곽선 중위값(2.25)과 같고, 손으로 그린 판보다 꼭짓점 처리가 정확합니다 — 직접 그린 판은 이음매를 축에 맞춘 정사각형으로 덮어 위·아래 꼭짓점이 벌어져 있었습니다. 소비자가 볼 수 있는 변화는 그 두 꼭짓점이 닫히는 것뿐입니다.

### Changed

- `model`의 출처를 `lds-authored`에서 `material-symbols`로 되돌렸습니다. 업스트림이 관리하는 원본을 쓰므로 저장소가 좌표를 들고 있지 않습니다.

### Corrected

- rc.64는 "`deployed_code`에는 외곽선 변형이 없으므로 직접 그렸다"고 적었습니다. 사실이 아닙니다. 같은 glyph에 FILL 축이 있고 `.../deployed_code/default/`가 FILL=0(외곽선), `.../deployed_code/fill1/`이 FILL=1(채움)입니다. rc.62가 들여온 것이 FILL=1이었고, rc.64는 처음 받은 파일을 측정하지 않고 path 구조만 보고 채움 디자인이라 단정한 뒤 대체 후보만 측정했습니다. 두 변형을 구분해 받으라는 근거를 생성기 주석에 남겼습니다.

## 0.1.0-rc.64 - 2026-08-09

### Added

- `check:icon-drawing-style` — 아이콘이 같은 손으로 그려졌는지 수치로 보는 검사입니다. 이름·정렬 검사는 있었지만 드로잉 스타일을 보는 검사가 없어, 획 두께가 base의 3.5배인 글리프가 경고 없이 들어왔습니다. Storybook 시각 회귀와 같은 chromium으로 각 글리프를 rasterize해 획 두께 중위값(24 그리드에서 1.5–3)과 잉크 비율(36% 이하)을 재고, base 이름이 stroke로 그려지는 것을 막습니다. solid가 의도인 글리프는 `-fill`·`-thick`·`nav-*` 접미사나 `SOLID_BY_DESIGN` 등록으로 가릅니다.

### Fixed

- `model` 아이콘을 base 외곽선 두께로 다시 그렸습니다. rc.62가 들여온 Material Symbols `deployed_code`는 세 면을 채우는 디자인이라 획 두께가 7.0, 잉크 비율이 40%였고, base 외곽선(중위값 2.25, 15–31%) 사이에서 그 글리프만 두껍고 어둡게 보였습니다. `deployed_code`에는 외곽선 변형이 없으므로 아이소메트릭 정육면체의 실루엣과 내부 모서리를 base 두께의 채운 path로 직접 그렸습니다 — 두께 2.25, 잉크 25.8%로 `storage`(26.6%)와 같은 자리입니다.
- 로봇·지도 의미 17개(`robot`·`joystick`·`waypoint`·`route`·`zone`·`layers`·`lidar`·`battery`·`battery-charging`·`gauge`·`signal`·`crosshair`·`map`·`cpu`·`volume-x`·`maximize`·`volume-2`)를 base와 같은 채운 path로 갈았습니다. 이전 구현은 `components/icon/Icon.jsx`에 남은 `stroke-width="2"` 선 그림 fallback이었고, iconography 문서가 인정한 Robotics extension이 아니라 옛 컴포넌트의 잔재였습니다. Apache 2.0 Material Symbols outlined 원본에 출처를 명시해 `assets/icon-source-overrides/`로 옮겼습니다. `ldsLegacyFallbacks`는 18에서 1(`apple`, 브랜드 마크)로 줄었습니다.

### Changed

- Iconography 가이드에 획 두께와 잉크 비율 기준을 적었습니다. 검사가 막는 값과 문서가 말하는 값이 같은 자리에서 나옵니다.

## 0.1.0-rc.63 - 2026-08-08

### Fixed

- `SideNav` 항목의 pointer hover가 보이지 않던 것을 고쳤습니다. hover 배경이 `fill-alternative`(elevated 표면 위 5% 중회색)였는데, 이 값은 지각 하한 아래라 셸에서 가장 큰 히트 타깃인 44px 행이 마우스에 반응하지 않는 것처럼 읽혔습니다. hover를 `fill-normal`(8%), pressed를 `fill-strong`(16%)로 한 단계씩 올려 hover < pressed 순서와, hover가 선택 wash(primary 14%)보다 약하다는 위계를 함께 유지합니다.

### Changed

- `SideNav` disclosure 자식 행 높이를 44px에서 36px로 낮추고 `--lds-side-nav-child-item-height`로 노출했습니다. 자식이 부모와 같은 높이면 위계가 들여쓰기와 1px 폰트 차이로만 남아 열린 그룹이 트리로 읽히지 않았고, `multiple={false}` accordion 소비자에서는 그룹 하나가 패널 세로를 과하게 차지했습니다. 자식 행은 접힌 레일에 존재하지 않으므로 레일↔패널 44px 행 높이 계약은 그대로이며, 36px는 WCAG 2.5.8 최소 타깃(24px)을 넘습니다. 이전 밀도가 필요한 소비자는 이 변수를 `44px`로 되돌립니다.
- rc.61이 세운 `check:surface-ownership`가 요구하는 후속 정리입니다. 상태를 들고 있는 액션이 `IconButton`에 인라인 `style`로 pressed 팔레트를 직접 칠하던 자리를 `ToggleIcon`으로 되돌렸습니다 — `aria-pressed`와 활성 팔레트는 프리미티브가 이미 소유한 계약이라, 소비 컴포넌트가 사본을 들고 있으면 갈라집니다. `ConversationMessage`(메시지 액션), `LogViewer`, `SelectionInspector`, `CanvasEditorCommandBar`, `HistoryToolbar`, `LayerPanel`, `FileUploadQueue`, `SearchableMultiSelect`가 대상이며, `pressed`가 없는 fire-and-forget 액션은 `IconButton`으로 남습니다. `SelectionInspector`는 지역 `IconButton` 재구현을 지우고 공용 프리미티브를 씁니다.

## 0.1.0-rc.62 - 2026-08-08

### Added

- `ConnectionRow` Product 컴포넌트: 연결 이름, 설명, 상태, 장식 시각 요소와 작업 슬롯을 한 행에 배치하고 420px 이하에서 작업을 별도 행으로 재배치합니다. 상태는 공용 `StatusIndicator`를 합성하며 제품이 권한·변경·확인 흐름을 소유합니다. (#43)
- AI/ML 모델을 나타내는 `model` 아이콘을 Apache 2.0 Material Symbols `deployed_code` 원본과 명시적 출처 정보로 아이콘 생성 파이프라인에 추가했습니다. (#44)

### Fixed

- `NetworkGraph`의 노드 클릭 표식과 edge control이 축소된 SVG 안에서도 최소 포인터 목표를 유지하고, 중첩 interactive semantics 없이 각각 독립된 컨트롤이 되도록 수정했습니다.
- 비활성 `TagInput`이 wrapper opacity로 텍스트 대비를 잃던 문제를 없애고, 읽기 가능한 비활성 표면과 `aria-disabled` 계약을 유지합니다.
- Docs surface 감사의 제거된 Source Disclosure story ID를 현재 `AvailabilityAndProvenance` 대표 Canvas로 교체하고, uncontrolled arg 갱신·play lifecycle을 다시 검증합니다.

### Verified

- 기존 `DataCollectionPanel` 구현·타입·반응형 스토리·접근성 계약과 공개 export가 rc.26부터 존재함을 재검증했습니다. (#34)
- 698개 Storybook story의 Axe 감사, 194개 Docs 표면, public/hidden IA 원장, 타입 소비자, 아이콘 정렬과 시각 회귀 검사를 통과했습니다.


## 0.1.0-rc.61 - 2026-08-07

### Added

- `check:surface-ownership` — 표면 소유 분류를 코드와 대조하는 검사입니다. A/B/C 분류는 2026-07-17 핸드오프 문서에만 있었고 어떤 검사도 코드와 비교하지 않았습니다. 그래서 `SourceDisclosure`가 「테두리 없는 콘텐츠」로 분류된 채 최초 공개 릴리스부터 rc.59까지 자기 둘레를 그렸고, 이미 테두리가 있는 제품 카드 안에서 두 번째 테두리를 만들고 있었습니다. 분류를 `docs/references/quality/SURFACE_OWNERSHIP_CONTRACT.json`으로 옮기고 `check:fast`에 연결했습니다.

  검사 범위를 정직하게 좁혔습니다. **borderless로 분류된 컴포넌트의 루트 요소가 테두리나 모서리를 선언하지 않는지**만 단언합니다 — 위의 실패 양상이고 루트의 style 객체만으로 건전하게 판정됩니다. `embedded-variant`와 `outermost`는 둘레를 그리는 게 맞지만 그리는 **위치**가 컴포넌트마다 달라(`ResourceState`는 안쪽 메시지 표면, `DataToolbar`는 아래 구분선만) 일괄 단언이 맞을 때보다 틀릴 때가 많으므로, 분류만 유지하고 자동 검증하지 않습니다. 파서가 루트를 찾지 못하면 통과가 아니라 실패이며 `rootUnresolved`와 사유를 계약에 적어야 합니다 — 침묵을 준수로 읽지 않기 위해서입니다.

  이 검사로 나머지 borderless 컴포넌트 8종(`Tree`·`LogViewer`·`StepList`·`PrimaryDetail`·`AnnotatedImage`·`EmptyState`·`Notification`·`SourceDisclosure`) 감사도 함께 끝났습니다. 루트에 둘레를 그리는 곳은 없었습니다 — rc.59에서 고친 것이 유일한 위반이었습니다.

## 0.1.0-rc.60 - 2026-08-07

### Fixed

- `SourceDisclosure`가 래칫 baseline에 묻어 두고 있던 계약 부채를 갚았습니다. `API_DRIFT_BASELINE`은 이 컴포넌트의 `emptyMessage`·`headingLevel`·`onSourceActivate`를 「문서화되지 않은 prop」으로 등재해 검사를 통과시키고 있었고, 네 번째 항목 `openLabel`은 rc.57에서 삭제된 prop이라 존재하지도 않는 것을 계속 면제하고 있었습니다. 셋을 `prompt.md`에 문서화하고 죽은 항목을 지워 baseline에서 이 컴포넌트 항목을 통째로 제거했습니다.
- `STORY_COVERAGE_BASELINE`의 `emptyStateGaps`에 올라 있던 것도 해소했습니다. `emptyMessage` prop이 있는데 `sources={[]}`를 보여 주는 스토리가 없었습니다. 빈 목록이 목록·토글·액션을 만들지 않고 한 줄로만 알리는지, 그리고 그 줄이 권한 때문에 비었을 때의 집계 줄과 섞이지 않는지 검증하는 스토리를 더했습니다(7건 → 6건).
- `list` 변형 설명에 rc.59에서 제거한 「테두리 있는」이 남아 계약이 자기모순이던 것을 고쳤습니다.

## 0.1.0-rc.59 - 2026-08-07

### Fixed

- `SourceDisclosure`의 `list` 변형이 자기 테두리·모서리·배경을 그리던 것을 제거했습니다. 2026-07-17 표면 감사는 이 컴포넌트를 **A 전략(테두리 없는 콘텐츠 — 컨테이너가 표면을 소유)** 으로 분류해 `Tree`·`LogViewer`·`StepList`와 같은 자리에 두었지만, 코드는 최초 공개 릴리스부터 자기 둘레를 그리고 있어 분류와 맞은 적이 없었습니다. provenance는 언제나 무언가 안에서 읽히므로(문서 카드, `Collapsible`, 상세 패널) 이 둘레는 감싸는 표면의 테두리 몇 px 안쪽에 두 번째 테두리를 만들었습니다 — 감사가 막으려던 바로 그 이중 둘레입니다. 행의 좌우 패딩도 함께 없애 목록이 위의 제목과 같은 축에 정렬됩니다. 그룹 표시는 행 사이 구분선이 소유합니다.

`ChartFrame`·`MetricCard`처럼 「제목을 카드 안 헤더로」 두는 배치는 C 전략(항상 최외곽)의 계약이라 이 컴포넌트의 모델이 아닙니다. 계약을 `SourceDisclosure.prompt.md`에 명시하고, 목록이 둘레를 다시 그리거나 제목 축에서 벗어나면 실패하는 단언을 스토리에 넣었습니다.

## 0.1.0-rc.58 - 2026-08-07

### Changed

- 인용 표현을 시스템 전체에서 조용한 채움 상자 하나로 통일했습니다. `Blockquote`와 `Prose`의 마크다운 `blockquote`가 그리던 3px primary 좌측 룰을 제거하고 `--color-semantic-fill-alternative` 배경 + `--radius-sm` 표면으로 바꿨습니다 — primary는 이 시스템의 인터랙션 잉크라 인용이 링크나 선택 강조로 읽혔고, 채움 상자는 「다른 문서에서 떠온 글」이라는 스니펫 관용구입니다. `SourceDisclosure`의 발췌(rc.57에서 Blockquote의 룰을 물려받아 같은 문제를 안고 있던 곳)도 목록 패널과 인라인 팝오버 양쪽에서 같은 표면을 씁니다. API 변경은 없습니다.

## 0.1.0-rc.57 - 2026-08-07

### Changed

- `SourceDisclosure`: replaced the `compact`/`collapsible` booleans with a single `variant: 'inline' | 'list' | 'chips'` (default `'inline'`) — a recessive "출처 N개" toggle that opens an anchored Popover, the resting shape the surveyed AI-assistant products (ChatGPT, Claude.ai, Gemini, Copilot, NotebookLM) converge on. `availability` no longer draws a badge for `available` or an omitted value; only the exception states (`stale`/`missing`/`error`/`unknown`) do, so a reachable source stays silent instead of competing for attention with the ones that need it. A new `badge` field carries a product-owned, always-visible verdict (a verification result, a sensitivity class) — a separate axis from reachability, since one source can be both 확인됨 and 오래됨 at once.

### Removed

- `SourceDisclosure` no longer renders a row for `availability: 'restricted'`. A source the user cannot open is withheld rather than listed — showing its title discloses that it exists, which is exactly what the permission check exists to prevent (RFC 9110 §15.5.5; every permission-aware search product surveyed omits rather than shows a locked placeholder). Withheld sources are reported as one aggregate line (`hiddenMessage`, combined with any upstream `hiddenCount`) and never folded into a visible source count. Native `details`/`summary` is gone in favor of a real disclosure button with `aria-expanded`/`aria-controls`: hiding the default marker to draw a custom chevron was breaking expanded-state announcement in VoiceOver/JAWS/NVDA, and iOS Safari + VoiceOver does not expose `summary`'s role or state at all. The button owns a 24×24 target per WCAG 2.2 SC 2.5.8; the source label itself is now the link, so the heaviest element in the row is the one that goes somewhere.

### Migration

- `compact` → `variant="chips"`. `collapsible` → drop the prop; it is now the default (`variant="inline"`). A bordered comparison list is `variant="list"`.
- `availability: 'available'` no longer needs to be set — omit it. Product-owned verdicts previously carried on `availability`/`availabilityLabel` (e.g. 확인됨/이견 있음) move to the new `badge` field.
- Sources already filtered out for lack of permission should stop being passed with `availability: 'restricted'` and instead be counted into `hiddenCount`; the row never rendered regardless, but its label text is no longer read at all.

## 0.1.0-rc.56 - 2026-08-07

### Fixed

- `FileBrowser`의 선택된 행에 테두리가 돌아왔습니다. 램프에 없는 `--color-semantic-line-normal-strong`을 참조한 탓에 `border` 단축 속성이 통째로 무효가 되어 테두리가 아예 그려지지 않았고, 선택은 배경 틴트와 글자 굵기로만 전달되고 있었습니다. 같은 일을 하는 `Tree`와 같은 `--color-semantic-primary-normal`을 씁니다 — 선택은 구분선이 아니라 강조 상태입니다. 흰 바탕 대비 4.66:1로 WCAG 2.2 1.4.11(3:1)을 넘습니다.
- `SourceDisclosure`의 인용문 좌측 규칙이 돌아왔습니다. 같은 원인으로 `borderLeft`가 무효가 되어 발췌가 패널 본문과 나란히 붙은 채 인용이라는 표시가 사라져 있었습니다. 똑같은 3px 좌측 규칙을 그리는 `Blockquote`와 같은 `--color-semantic-primary-normal`을 씁니다.
- `AnnotatedImage`의 관심 영역 상자와 지점 라벨이 다시 둥글어집니다. `--radius-xs`가 정의되지 않아 `borderRadius`가 무효가 되고 초깃값 0으로 떨어져 모서리가 각져 있었습니다.
- `MobileSystemBars`의 배터리 윤곽이 각진 사각형으로 그려지던 것을 고쳤습니다. 같은 `--radius-xs` 결함이었습니다. 이 글리프는 제품 UI가 아니라 OS 크롬을 흉내 낸 것이라 주변과 같이 raw 픽셀로 그리며, 램프의 4px은 8px 높이의 절반이라 끝이 캡슐이 되므로 2px을 명시합니다.

### Added

- `--radius-xs: 4px`. 명명 반지름 램프가 `sm`(6px)에서 시작해 그 아래 단계가 없었는데, 두 컴포넌트가 각각 `--radius-xs`를 참조하고 있었습니다 — 램프에 그 단계가 있는 것처럼 읽힌다는 뜻이라 사용처가 아니라 램프의 빈자리가 결함이었습니다. `--radius-4`(WDS 배지 패리티용 별칭)로 바꿔 쓰면 다음 사람이 다시 `--radius-xs`를 찾게 됩니다.

## 0.1.0-rc.55 - 2026-08-07

### Fixed

- `ConfirmDialog`의 제목이 본문과 같은 크기로 그려지던 것을 고쳤습니다. 제목이 램프에 없는 `--heading3-*`을 참조하고 있었고, 정의되지 않은 커스텀 속성을 폴백 없이 쓴 `font-size` 선언은 계산 시점에 무효가 되어 상속값으로 떨어집니다 — 18px이어야 할 제목이 본문과 똑같은 14px로 그려져 위계가 굵기 하나에만 걸려 있었습니다. 본문이 두 줄만 되어도 제목보다 커 보였습니다. 이제 형제인 `Modal`·`Sheet`·`Drawer`와 같은 단을 씁니다 — 제목 `--headline1-*`(18px) `--fw-extra`, 본문 `--body2-size`(15px) `line-height: 1.7`.

### Added

- `check:token-hygiene`에 `danglingReferences` 검사를 더했습니다. 이 파일의 나머지 검사는 전부 「정의해 놓고 안 쓰는」 방향만 보았기 때문에 위 `--heading3-size` 같은 반대 방향 — 「참조하는데 정의가 없는」 — 결함이 조용히 살아남았습니다. 폴백 없는 `var(--x)`가 어디에도 정의되지 않으면 이제 실패합니다. 컴포넌트가 자기 루트에 심는 지역 변수(`ViewerFrame`의 `--viewer-*` 등)는 정의로 인정합니다. 기존 4건(`--radius-xs` 2파일, `--color-semantic-line-normal-strong` 2파일)은 알려진 부채로 baseline에 기록했습니다.

## 0.1.0-rc.54 - 2026-08-06

### Fixed

- `NetworkGraph`가 그림이 바뀐 것을 보조기술에 알립니다. 이웃을 펼쳐 대상이 늘거나 필터로 그림이 비는 순간을 상시 마운트된 polite 영역이 말합니다 — 종전에는 큐를 눌러 대상이 6개에서 9개가 되어도 아무 말이 없었습니다. 이 컴포넌트가 더한 바로 그 상호작용이 보조기술에는 일어나지 않은 일이었습니다. 첫 렌더에는 말하지 않습니다.

## 0.1.0-rc.53 - 2026-08-06

### Fixed

- `NetworkGraph`의 빈 그림도 «이름»을 갖습니다. 종전에는 이름을 SVG만 갖고 있어 그릴 것이 없으면 이름도 함께 사라졌고, 스크린 리더에는 「표시할 관계가 없습니다」만 남아 무엇이 비었는지 알 수 없었습니다 — 한 화면에 관계도가 둘이면 어느 쪽 이야기인지조차 알 수 없었습니다.
- `NetworkGraph`의 빈 그림에서 `description`이 다시 이어집니다. `aria-describedby`를 들고 있던 것이 그 사라진 SVG였으므로, 숨은 설명은 아무도 가리키지 않는 죽은 마크업이었습니다.
- `NetworkGraph`가 빈 상태에서 같은 문장을 두 번 말하지 않습니다. 자동 요약은 빈 상태 문구 그 자체입니다.

## 0.1.0-rc.52 - 2026-08-06

### Fixed

- `NetworkGraph`의 관계가 «양 끝»을 말합니다 — 「LK Portal에서 Context Gateway로, 사용함」. 종전에는 라벨만 이름으로 써서 스크린 리더에 「사용함, 버튼」이라고만 들렸고, 같은 라벨을 가진 관계가 여럿이면 서로 구별조차 되지 않았습니다. 관계가 전부인 그림에서 관계의 자리가 아무 정보도 나르지 않던 셈입니다. `directed={false}`는 「A와 B 사이」, 자기 참조는 「A 자기 자신」으로 말합니다.

## 0.1.0-rc.51 - 2026-08-06

### Fixed

- `NetworkGraph`에서 `onSelectEdge`를 준 관계를 키보드로 고를 수 있습니다. 종전에는 관계선에 `role="button"`과 이름을 주고도 `tabIndex={-1}`이라 마우스로만 고를 수 있었습니다 — 같은 동작에 두 등급의 접근이 생기던 자리입니다. 관계는 «떠나는 노드» 뒤에 자리를 잡아 「이 대상 — 이 대상에서 나가는 관계들 — 다음 대상」으로 읽히고, 포커스 링도 붙습니다. 탭 스톱은 여전히 하나입니다.

## 0.1.0-rc.50 - 2026-08-06

계약 문서만 바뀝니다. 구현은 rc.49와 같습니다.

- `NetworkGraph`의 `force` 비용을 실측해 적었습니다: 노드 100개 43ms, 200개 55ms, 400개 160ms, 800개 395ms. 격자로 이웃만 보는 근사를 시험했으나 매 틱 격자를 세우는 비용이 더 커서 되돌렸습니다.
- 노드 끌기가 마우스와 손가락 둘 다에서 동작한다는 것을 계약에 적었습니다. 이미 그렇게 되어 있었지만 적혀 있지 않았습니다.
- 미니맵은 만들지 않습니다. 「보는 창」을 소유한 것은 액자이므로, 액자·확대 조절·범례와 같은 경계에 둡니다.

## 0.1.0-rc.49 - 2026-08-06

### Fixed

- `NetworkGraph`의 기본 `edgeColor`가 대비를 갖는 선 색으로 바뀌었습니다. 종전에는 구분선용 hairline 토큰이라 색을 주지 않은 소비자의 관계선이 배경 대비 1.3:1이었습니다 — 관계가 사실상 보이지 않았습니다. 관계선은 내용을 이해하는 데 필요한 그래픽이므로 배경과 3:1을 지켜야 합니다(WCAG 1.4.11). 측정 4.74:1입니다. `edge.color`를 주는 소비자는 영향받지 않습니다.

## 0.1.0-rc.48 - 2026-08-06

### Fixed

- `NetworkGraph`의 선택 표시가 유형 색이 아니라 강한 중립색으로 그려집니다. 종전에는 유형 색을 40% 불투명도로 둘러 배경 대비가 1.6:1까지 떨어졌습니다 — 비텍스트 표시가 지켜야 하는 3:1의 절반입니다. 색은 앱이 소유하므로 그 색에 대비를 맡길 수 없습니다. 무엇을 골랐는지는 링 안의 채움색이 이미 말합니다. `card`도 테두리 굵기만 바뀌던 것에서 같은 링을 받습니다.

## 0.1.0-rc.47 - 2026-08-06

### Fixed

- `NetworkGraph`의 포커스가 «보입니다». 순회의 모든 자리(노드와 펼치기 큐)가 `:focus-visible`에서 켜지는 링을 갖습니다. 종전에는 포커스가 가도 `outline`이 `none`이라 화면에 아무 표시가 없었습니다 — 거의 전부가 키보드 계약인 컴포넌트에서 자기 자리를 볼 수 없었습니다(WCAG 2.4.7). 선택 링과 다른 색을 씁니다: 「지금 여기 있다」와 「이것을 골랐다」는 다른 말입니다.

## 0.1.0-rc.46 - 2026-08-06

### Fixed

- `NetworkGraph`의 `layout="force"`가 `card`에서 층 배치로 돌아갑니다. 계약은 「`force`도 `dot` 전용」이라 못박고 있었지만 구현이 `nodeShape`을 보지 않아, `card`에 주면 카드가 실제로 떠다녔습니다 — 흐름도에서 위치는 곧 의미이고 사용자가 놓은 자리는 사용자의 저작물입니다.
- `NetworkGraph`의 `layout="manual"`이 좌표를 주지 않은 노드를 놓인 것들 «아래»에 한 줄로 늘어놓습니다. 종전에는 원점에 몰아 두어, 좌표 없는 노드끼리 쌓이고 그 자리의 노드 아래로 숨었습니다. 같은 좌표를 «일부러» 준 경우는 그대로 겹칩니다.
- `NetworkGraph`의 `card` 세로 관계가 사이에 «낀» 노드가 있을 때만 옆으로 돌아갑니다. 종전에는 피할 것이 없어도 늘 부풀어, 나란한 카드 둘 사이에 74px짜리 활이 생겼습니다.

## 0.1.0-rc.45 - 2026-08-06

### Fixed

- `NetworkGraph`가 같은 두 노드를 잇는 관계들을 부채처럼 «각자 다른» 곡률로 벌립니다. 종전에는 모두에게 같은 곡률을 주어 같은 방향으로 난 둘이 정확히 포개졌습니다 — 화면에 관계 셋이 있는데 눈에는 둘만 보였습니다. 부채는 쌍을 기준으로 펴므로 반대로 흐르는 관계도 남의 자리에 앉지 않고, 홀수 개일 때 한가운데 것은 곧게 남습니다.
- `NetworkGraph`가 관계 이름도 담길 자리에 맞춰 자릅니다. 담길 상자가 없어 보이지만 그대로 두면 라벨 하나가 그림 밖으로 뻗어 액자에 잘리거나 가로 스크롤을 만듭니다. 전체 이름은 관계의 접근성 이름과 `<title>`에 남습니다.

## 0.1.0-rc.44 - 2026-08-06

### Added

- `NetworkGraph`의 `root`가 «탐색 시작점»으로 드러납니다. `dot`에서 파선 링과 접근성 이름이 함께 붙어, 그림이 무엇을 중심으로 펼쳐진 것인지 보는 사람과 듣는 사람 모두에게 전해집니다. 크기로 말하지 않습니다 — 반지름은 `size`가 쓰는 축입니다. `card`에서는 첫 단계라는 사실을 왼쪽 끝이라는 자리가 이미 말하므로 아무것도 덧그리지 않습니다.

### Fixed

- `NetworkGraph`가 자기 자신을 잇는 관계를 노드 위의 고리로 그립니다. 종전에는 2차 베지어로 그려져 시작점과 끝점이 같아 길이 0의 path가 되었고, 관계가 화면에서 사라지면서도 탭으로는 닿았습니다. 같은 노드에 고리가 여럿이면 각도를 돌립니다.
- `NetworkGraph`가 중복된 노드·관계 `id`를 그리지 않습니다. 먼저 온 것만 남깁니다 — 같은 `id`가 둘이면 `tabindex="0"`인 노드가 둘이 되어 「탭 한 번에 그림 안으로」라는 계약이 깨졌습니다.
- `NetworkGraph`의 방향키가 화면에 놓인 자리를 따라 돕니다. 위에서 아래로, 같은 줄 안에서는 왼쪽에서 오른쪽으로. 종전에는 입력 배열 순서를 따라, →를 눌렀는데 왼쪽 노드로 가는 일이 있었습니다.
- `NetworkGraph`가 이름을 담길 자리에 맞춰 자릅니다(`…`). `card`에서 긴 이름이 면 밖으로 흘러나오고 있었습니다. 전체 이름은 접근성 이름과 `<title>`에 남습니다. 글자 폭은 넓은 글자와 좁은 글자를 나눠 세어 어림합니다 — 글자 수에 평균값을 곱하면 「LK Portal」과 「플랫폼·개발자 도구」가 같은 폭으로 계산됩니다.
- `NetworkGraph`의 펼치기 큐가 24×24로 눌립니다. 보이는 칩은 노드를 가리지 않도록 18px로 두고, 관계선이 쓰는 것과 같은 방식으로 투명한 표적을 겹칩니다.
- `NetworkGraph`의 자동 요약이 규모를 말하고 내용을 옮겨 적지 않습니다. 앞의 열 개만 이름으로 부릅니다 — 노드 300개에서 3,204자를 읽던 것이 81자가 됩니다.
- `NetworkGraph`가 모션이 꺼져 있을 때 같은 물리 계산을 두 번 돌리지 않습니다. 노드 800개에서 0.5초를 한 번 더 물던 일입니다.

## 0.1.0-rc.43 - 2026-08-06

### Fixed

- `NetworkGraph`의 관계 라벨이 빈자리를 못 찾을 때 «가장 덜 겹치는» 후보로 갑니다. 종전에는 곡선 한가운데로 되돌렸는데, 그 자리는 하필 이미 막힌다고 판정한 첫 번째 후보였습니다. 그렇게 놓은 자리도 차지한 것으로 기록해 뒤따르는 라벨이 같은 자리에 쌓이지 않게 합니다.

## 0.1.0-rc.42 - 2026-08-06

### Fixed

- `NetworkGraph`의 `dot` 노드가 이름이 차지하는 자리까지를 몸집으로 칩니다. 이름은 원 «밖»에 있고 원보다 훨씬 넓은데(반지름 16px 점에 붙은 「플랫폼·개발자 도구」는 110px가 넘습니다) 충돌 힘이 반지름만 보고 밀어, 점 둘은 안 닿는데 이름끼리 포개졌습니다. `card`도 상자 크기로 밀립니다 — 종전에는 점의 기본 반지름으로 밀리고 있었습니다.
- `NetworkGraph`의 `dot` 노드 이름과 캡션에 배경색 후광을 둡니다(`paint-order`). 관계선은 직선이라 돌아가지 않으므로, 선이 이름 위를 지나도 글자가 계속 읽힙니다.
- `NetworkGraph`의 관계 라벨이 피해 가는 상자를 글자가 실제로 놓이는 자리에 맞췄습니다. 캡션 상자가 2px 위에 잡혀 있어 스침이 남았습니다.

## 0.1.0-rc.41 - 2026-08-06

### Added

- `NetworkGraph`에 `layout="force"` — 물리로 자리를 잡는 노드-링크 장르의 표준 배치입니다. 관계는 고무줄처럼 당기고, 노드끼리는 밀어내고, 겹치면 튕겨나고, 전체는 중심에 묶입니다. 격자에서 출발해 고정 틱 수만큼 돌리고 난수를 쓰지 않으므로 수렴 좌표는 여전히 결정론적이며, 움직임만 선택입니다 — `prefers-reduced-motion`이거나 `motion="none"`이면 수렴한 자리를 바로 그립니다. 노드를 끌면 그 노드는 포인터가 소유하고 물리는 이웃으로 흐릅니다.
- `NetworkGraph`의 `+N` 펼치기 큐가 «컨트롤»이 되었습니다. 이름과 `aria-expanded`를 갖고 roving 포커스 순회에 들어와, 클릭과 키보드가 같은 표적을 씁니다. 펼친 뒤에도 사라지지 않고 `−`로 남아 왕복이 대칭입니다. 새 노드는 이웃 둘레에서 태어나 물리에 밀려 퍼집니다(`node.expanded`로 상태를 알려주세요).

### Fixed

- `NetworkGraph`의 `dot` 관계선을 직선으로 되돌렸습니다. 곡률은 같은 두 노드를 잇는 관계가 여럿일 때만 씁니다 — 구조를 읽는 그림에서 그 외의 곡률은 정보가 아니라 장식입니다.
- `NetworkGraph`에서 선택과 펼침이 한 컨트롤을 나눠 쓰던 문제를 고쳤습니다. 노드는 더 이상 `aria-expanded`를 들지 않습니다 — 스크린 리더가 「축소됨, 버튼」으로 읽는데 누르면 선택되어 기대와 어긋났습니다.
- `layout="force"`와 펼치기 큐는 `nodeShape="dot"`에서만 동작합니다. 흐름도에서는 위치가 의미이고 배치가 사용자의 저작물이라 무엇도 노드를 스스로 옮겨서는 안 되며, 플로우에서 접히는 것은 이웃이 아니라 한 노드 안의 서브그래프라 개념이 다릅니다.

## 0.1.0-rc.40 - 2026-08-06

### Fixed

- `Icon.unlink` now uses the official Material Symbols outlined `link_off` asset instead of a custom-drawn glyph. The public icon name and API are unchanged.

## 0.1.0-rc.39 - 2026-08-06

### Added

- `Icon` adds `unlink`, a semantic broken-link glyph for disconnect and unbind actions.

## 0.1.0-rc.38 - 2026-08-06

### Added

- `NetworkGraph` — 대상과 관계를 노드·엣지로 그리는 관계도. 두 소비 제품이 각각 손으로 구현하던 것(합쳐 2000줄 남짓)을 하나로 모았습니다. `nodeShape`로 업계의 두 관행을 모두 그립니다: `dot`은 노드-링크 다이어그램(색이 찬 원 + 바깥 라벨, 색은 범주·반지름은 양), `card`는 플로우 에디터(이름을 담는 카드 + 좌우 포트). 배치는 `layered`·`columns`·`manual` 전략이고 셋 다 결정론적이라 시각 회귀 비교가 성립합니다. 노드·관계의 상태(`live`/`degraded`/`blocked`/`idle`/`disabled`)는 유형 색을 건드리지 않고 불투명도와 파선으로만 표현합니다 — 「무엇인가」와 「지금 어떤가」가 한 색에 섞이면 둘 다 읽을 수 없습니다. 유형 색은 값을 구분하는 데이터이므로 앱이 소유하고 컴포넌트는 받기만 합니다. 노드 묶음은 하나의 roving tab stop이고 방향키로 이동, Enter/Space로 선택하며, 접힌 이웃은 왼쪽 위 `+N` 확장 큐와 접근 가능한 이름이 함께 알립니다. 액자·확대 조절·범례는 그리지 않습니다 — `ViewerFrame`·`ViewerToolbar`·`Legend`와 조합하세요.

## 0.1.0-rc.37 - 2026-08-05

### Fixed

- `Input` narrows instead of overflowing a container it does not fit. Both of the field's flex boxes carried the default `min-width: auto`, so the field could not shrink below its content's minimum size — with an `actionRight` that minimum is the text area plus every action button, and the field spilled out of any container narrower than roughly 310px. Measured against `SecretField` (reveal + copy) inside a 271px callout: the field was 307px and overflowed by 36px, and now matches its container. Every composition built on `Input` inherits the fix.

## 0.1.0-rc.36 - 2026-08-05

### Fixed

- `SecretField` copies where the Clipboard API does not exist. `navigator.clipboard` is exposed only in a secure context, so a product served over plain HTTP on a LAN hostname had a copy button that could do nothing but report failure — on a field whose value is typically shown once. The component now falls back to the legacy selection command, which needs no secure context and which browsers still honour inside a user gesture. Behaviour is unchanged wherever the Clipboard API is present.

## 0.1.0-rc.35 - 2026-08-05

### Fixed

- Synced the Storybook inventory, information-architecture audit, primary-description review, and generated component registry to the current 680-story release surface.
- Added reviewed coverage for the SideNav single-open scenario and the Data Collection Panel implementation-contract stories.

## 0.1.0-rc.34 - 2026-08-05

### Added

- `SideNav multiple={false}` supports accordion navigation so only one disclosure group remains open at a time. The Portal sidebar opts into this mode.

### Fixed

- Regenerated the tracked legacy distribution artifacts so the SideNav accordion release is reproducible in CI.

## 0.1.0-rc.33 - 2026-08-05

### Added

- `SideNav multiple={false}` supports accordion navigation so only one disclosure group remains open at a time. The Portal sidebar now opts into this mode.

## 0.1.0-rc.32 - 2026-08-04

### Fixed

- Aligned brand-surface foreground roles and generic control mappings with the official navy color system, including generated package artifacts and contrast guardrails.

## 0.1.0-rc.29 - 2026-08-04

### Fixed

- Regenerated the tracked artifacts from the exact rc.29 source revision after the release version bump so bundle hashes match the canonical Windows build.

## 0.1.0-rc.31 - 2026-08-04

### Added

- Added the Korean UI copy review contract, deterministic validation, and cross-repository product copy integration.

## 0.1.0-rc.30 - 2026-08-04

### Fixed

- Removed stale generated bundle chunks so the tracked package artifacts exactly match the canonical Windows build used by the immutable release gate.

## 0.1.0-rc.28 - 2026-08-04

### Fixed

- Updated the package-split contract pins and workspace dependency identities for the immutable rc.28 package set.

## 0.1.0-rc.27 - 2026-08-04

### Fixed

- Regenerated the tracked Windows package artifacts from the canonical CI toolchain so the immutable release gate and consumer package set use reproducible hashes.

## 0.1.0-rc.26 - 2026-08-04

### Added

- `DataCollectionPanel` Product extension composes an embedded `DataToolbar`, `ResourceState`, wide and compact collection content, and an optional footer into one continuous LDS surface.
- Container-responsive collection content switches to a consumer-supplied semantic compact view below 768px while preserving the native wide view when no compact representation is provided.

### Fixed

- Initial and preserved loading, refreshing, error, stale, offline, empty, and restricted states now apply deterministic content and footer visibility rules.
- Empty or rendered-null footers no longer leave a bordered strip, allowing single-page consumers to omit pagination cleanly.

### Validation

- Added interaction and Axe-guarded stories for layout boundaries, state policy, semantic narrow content, surface customization, and null-footer suppression; validated the packaged Product extension in the LK Portal project directory.

## 0.1.0-rc.25 - 2026-08-04

### Added

- Button, Input, Textarea, SearchField, Select, FieldAction, SegmentedControl, Tabs, Card, DataToolbar, SideNav, DropdownMenu, Popover, Tooltip, and Modal now expose typed root/ref, named-part `classNames`/`styles`, component-scoped `vars`, and stable `data-slot` contracts.
- `LdsProvider`, `useLdsRuntime`, `createLocalStorageManager`, and `LdsColorSchemeScript` provide additive color-scheme, direction, locale, storage, Portal-target, and z-index runtime composition.
- `MessageFeed viewportInset="compact|comfortable"` provides a semantic content-inset axis while preserving the chrome-free viewport and compact default.

### Fixed

- `SideNav` now supports opt-in single-group disclosure plus controlled and uncontrolled expanded-group state. Active route changes and collapsed-rail expansion respect the selected policy without changing the existing multiple-group default.
- `UserMenu` pointer opening no longer moves focus onto the first menu item, so the open trigger and menu do not compete for emphasis. Keyboard opening retains first/last-item entry focus.
- Docked `SideNav` footer `UserMenu` popovers now align their inline start with the account trigger by default. Consumers can override the `viewportPadding` clamp inset when a different viewport gutter is required.
- DropdownMenu, Popover, Tooltip, and Select popups now use the shared owner-document Portal, overlay stack, four-side flip/shift positioning, topmost dismiss, nearest theme/`dir` inheritance, and component-variable propagation outside clipping ancestors.
- Modal, Drawer, Sheet, and ConfirmDialog now share Portal layering, nested topmost focus containment, background inerting, body scroll locking, and deterministic focus restoration.
- Public refs now target the documented native control or semantic root, including polymorphic Button/Card/FieldAction roots and separate field `rootRef` targets.

## 0.1.0-rc.20 - 2026-08-03

### Fixed

- `Table` and `DataGrid` no longer reserve a stable scrollbar gutter when they only scroll horizontally, so full-width row dividers reach the card edge again. Consumers can still opt into a stable gutter with `style.scrollbarGutter`.
- Added a fast source-level regression gate for the default auto-gutter contract.

## 0.1.0-rc.19 - 2026-08-02

### Fixed

- Regenerated the tracked `dist` bundle with the clean CI dependency install so the release gate sees the same packed artifact set that GitHub Actions will publish.

## 0.1.0-rc.18 - 2026-08-02

### Fixed

- The Windows release availability probe now invokes `npm.cmd` through the shell, so it can distinguish an explicit registry 404 from process-launch errors before publishing immutable packages.

## 0.1.0-rc.17 - 2026-08-02

### Fixed

- `Select` now has a packed Core + Theme artifact gate: every fallback-free CSS custom property referenced by its shipped module graph must be defined by the two shipped stylesheets, preventing listbox and option layout tokens from silently falling back to browser defaults.
- The immutable-package release workflow now distinguishes an explicit registry 404 from authentication or transport failures; it never treats an unverified package lookup as permission to reuse a version.

## 0.1.0-rc.16 - 2026-08-02

### Added

- `IconButton` now provides a token-backed 24px `xs` density while retaining the 28px WDS-compatible `custom` size, with explicit `sm` and `md` size tokens.
- `Table` columns can opt into `truncate` so constrained tables ellipsize header and body content without forcing horizontal overflow.

### Fixed

- `Select size="sm"` keeps its hidden option-width measurement out of layout flow, so the root and trigger remain at the 32px compact height.

## 0.1.0-rc.15 - 2026-08-02

### Fixed

- The LanguageSwitcher interaction contract now waits for its portalled menu to finish fixed-position layout before clicking an option, removing a Windows CI timing race without changing component behavior.

## 0.1.0-rc.14 - 2026-08-02

### Fixed

- Portalled root and nested menus now preserve the nearest explicit light, dark, or automatic theme, so escaping an overflow container does not reset overlay colors.
- Storybook portal contracts now query the owner document, keep the visual comparison story isolated from the Table overflow regression, and ignore hidden measurement controls in rendered-style checks.
- Development dependency overrides resolve the current PostCSS path-traversal and brace-expansion denial-of-service advisories.

## 0.1.0-rc.13 - 2026-08-02

### Fixed

- Source line endings are normalized to LF before package generation so legacy root bundles are byte-identical between long-lived Windows checkouts and clean GitHub runners.
- `DropdownMenu` root panels now portal to the owner document with fixed viewport positioning, so row-action menus escape `Table` and other scroll-container clipping without changing the container's scroll height. Existing trigger/menu ARIA wiring, keyboard focus, flip, shift, and constrained-height behavior are preserved.

## 0.1.0-rc.12 - 2026-08-02

### Fixed

- Release artifacts are regenerated with the repository's canonical Node 22.17.1 and npm 10.9.2 runtime so the clean-runner generated-artifact gate is deterministic.
- `size="sm"` input controls now use component-owned label1 typography tokens (14px/20px) while the existing body1 tokens remain the medium-size default. `Input`, `SearchField`, `Select`, `AutoComplete`, `Combobox`, `PasswordInput`, `InputGroup`, `NumberField`, `TimePicker`, `DatePicker`, and `Textarea` share the compact density contract.

## 0.1.0-rc.11 - 2026-08-02

### Fixed

- The immutable release job now installs the pinned Playwright Chromium runtime before running browser-backed color-contrast checks on a clean GitHub Actions runner.
- `Select` now derives its intrinsic minimum width from the complete option set instead of the current value, so choosing a shorter label no longer shifts neighboring toolbar controls; narrow containers still cap the control at their available width.

## 0.1.0-rc.10 - 2026-08-02

### Fixed

- The immutable release probe now clears the expected `npm view` miss exit code before the PowerShell step completes, so a genuinely unpublished release candidate can proceed to validation and publication.

## 0.1.0-rc.9 - 2026-08-02

### Fixed

- The immutable release workflow now treats an unpublished `npm view` result as the expected probe outcome on current PowerShell runners instead of failing before inspecting the native exit code.

## 0.1.0-rc.8 - 2026-08-02

### Fixed

- `DataToolbar` now omits an empty header row, keeping controls-only toolbars vertically symmetric, and renders no surface when both header and controls are absent.

## 0.1.0-rc.7 - 2026-08-02

### Fixed

- Restored the nested `@lk-design-system/lds-core` and `lds-product` rc.4 lock entries required by the vendored Robotics rc.4 package, so the immutable release workflow can install the tagged source with `npm ci`.

## 0.1.0-rc.6 - 2026-08-02

### Added

- `SegmentedControl` options accept `count`, allowing a named `radiogroup` to expose per-value result totals without falling back to independent toggle chips or tab semantics.
- Counted segments retain the existing roving tab stop, Arrow/Home/End selection contract, disabled-option skipping, hover, selected state, and focus ring.

### Migration

- Replace hand-composed single-select `FilterChip` groups that display counts with `SegmentedControl` options shaped as `{ value, label, count }`.

## 0.1.0-rc.5 - 2026-08-02

### Added

- `FieldAction` provides the supported field-plus-action composition contract at compact and default densities.
- `Card as` preserves native `article`, `section`, and `li` roots; `Card surface="subtle"` provides a flat inset group surface in light and dark themes.
- `DataToolbar searchable={false}` supports count/filter/action-only collection headers without an inert search control or empty controls row.
- Immutable package release workflow: the `lds-v<version>` tag identifies the exact source commit, every package in the set shares that version, and CI rejects a tag/version that already exists in GitHub Packages.

### Fixed

- Portal workarounds for Card semantics, inset group surfaces, searchless collection headers, and field/action height alignment can now be removed without local surface or dimension overrides.

### Release

- `0.1.0-rc.4` is retired and will not be overwritten again. This release is the first package set governed by the tag and registry preflight checks above.

## 0.1.0-rc.4 - 2026-07-31

### Changed

- **Breaking — package scope.** The four published packages move from `@lk-robotics/*` to `@lk-design-system/*`, matching the GitHub organization that owns this repository. GitHub Packages files a scoped npm package under the organization named by its scope, so the old names placed the design system under LK-ROBOTICS while its source lived under LK-Design-System.

  | before | after |
  | --- | --- |
  | `@lk-robotics/lds-core` | `@lk-design-system/lds-core` |
  | `@lk-robotics/lds-theme` | `@lk-design-system/lds-theme` |
  | `@lk-robotics/lds-product` | `@lk-design-system/lds-product` |
  | `@lk-robotics/design-system-core` | `@lk-design-system/design-system-core` |

  There is no registry-level redirect for a scope rename. Consumers must add `@lk-design-system:registry=https://npm.pkg.github.com` to `.npmrc` and update their dependencies. The `@lk-robotics/*` packages stay published through the transition so a consumer that has not moved keeps resolving instead of failing with a 404.

  `@lk-robotics/lds-robotics-ui` is unchanged in this release; it moves once the Robotics repository republishes under the new scope, after which the vendored tarball here is replaced.

  Cross-repository governance recognises both scopes for the duration: the conformance CLI's LDS-package predicate, the consumer scanners, and the migration checks match either namespace, so a repository the migration has not reached is still checked rather than silently skipped.

### Added

- Every published manifest now declares `repository` (with `directory`), `homepage`, and `bugs`. Package and repository finally share an owner, so GitHub can link them; the workspace root previously pointed at `lk-design-system.github.io` rather than this repository.

## 0.1.0-rc.3 - 2026-07-30

### Fixed

- `Button`: `aria-busy` stays a boolean when `loading` is the string `'inline'`. The prop value was reaching the attribute directly, so an inline-loading button announced `aria-busy="inline"` — not a valid boolean, and assistive technology read it as absent.

## 0.1.0-rc.2 - 2026-07-30

### Added

- `OverlayStatusChip`: the Status-family chip promoted from Robotics after the proposal review, for status that must stay legible over a viewport rather than on a panel surface.
- `loading="inline"` on `Button`: a busy state that keeps the label in place instead of swapping it for a spinner.
- `status-negative` in the Robotics upstream token manifest.

### Changed

- The severed-link indicator draws its slash from the shared icon source rather than a local path.
- Viewer overlay surfaces resolve their opacity from one source (`_viewerOverlaySurface.js`, strong/soft), so `ViewerToolbar` and the Robotics kit consume levels instead of each redefining them.

## 0.1.0-rc.1 - 2026-07-22

### Added

- `DescriptionList variant="stacked"`: the term sits above a regular-weight value with spacing instead of hairline rows, for narrow detail panels and cards where a fixed term column wastes width and uniform bold flattens emphasis. The default row presentation is unchanged, so this is additive.
- `Tabs` tab/panel wiring: each tab now carries a generated id (overridable per item with `tabId`) and points at its panel through `panelId`, so consumers can complete the APG tab ↔ `tabpanel` relationship that the component previously made impossible to express.
- `Wizard onComplete` and `completeLabel`: on the last step the next control becomes the completion action instead of a dead disabled button. Without `onComplete` the previous behaviour is kept.
- `RefreshControl refreshLabel` now names an icon-only refresh action, and `PageIndicator groupLabel` replaces the previously hardcoded English group name.

- Nested submenus for `DropdownMenu` and `Menubar` through recursive `items`: `submenuMode="flyout"` (portaled beside the parent panel) and `submenuMode="drill"` (same-panel swap with a back control), sharing one keyboard/aria contract.
- `Calendar` and `DatePicker` blocked dates via `minDate` and `isDateDisabled`; disabled days stay focus-traversable but cannot be selected.
- `DashboardGrid fillLastRow` and the Dashboard Navigation pattern page (fixed panel, overlay peek rail, top-bar collapse toggle, 320px fallback).
- Added additive `/core`, `/theme`, `/product`, and `/robotics` package subpaths with matching ESM, CJS, and type entries. The aggregate root remains the exact compatibility union of all four layers.
- `NavigationAnnotationLayer`: an SVG `<g>` provider that coordinates cross-entity label collisions across the six navigation overlays (`RouteOverlay`, `TrajectoryOverlay`, `LaneOverlay`, `WaypointMarker`, `SpatialRegion`, `FacilityTransition`). Colliding labels nudge vertically (≤56 CSS px by default, direction-constrained to preserve each overlay's row contracts) and, when no slot remains, only the lowest-priority label is hidden — markers, state badges, accessible names, true anchor `data-*` coordinates, and the semantic mirror never change. Priority is state-first (selected > focused > alarm > active) with paint-order kind weight as tie-break; layout is measured from real DOM rects via `getScreenCTM()` and is deterministic. Overlays rendered without the provider behave exactly as before.
- `variant="embedded"` on `ViewerFrame` (and its `Scene3DFrame` / `Map2DCanvas` / `VideoStreamTile` presets), `DataGrid`, and `DataToolbar`. When one of these surfaces is nested inside another surface — a `CanvasEditorShell` canvas slot, a `Card`, a wrapping collection `section`, or a `DockPanel` body — `embedded` drops the component's own border and radius so the parent owns one continuous perimeter. Viewport/grid chrome, normalized state, HUD/toolbar, and accessibility roles are unchanged; `DataToolbar` keeps only a bottom divider as a header bond. Default `standalone` is unchanged, so this is non-breaking. Extends the existing `variant="embedded"` convention (`Banner`, `FilterBar`, `ResourceState`) to container/frame surfaces.

### Fixed

- Menu keyboard navigation no longer loses a keystroke to the queued entry focus. `DropdownMenu`, `Menubar`, and `SplitButton` share a roving-focus engine that focuses the edge item one animation frame after the menu (or a drill level) renders; a key pressed before that frame arrived was silently undone when it fired, so drilling into a submenu a second time left focus on the first item and the submenu never opened. The queued frame is now cancelled as soon as keyboard navigation moves focus.
- Selecting one `Category` chip no longer leaves a previously `active` chip selected as well, and the same duplicate-selection defect is fixed in `Tabs`. `item.active` now initializes the uncontrolled selection instead of being merged into every render, so exactly one chip or tab is ever current.
- Navigation semantics that were visual-only are now exposed to assistive technology: `Steps` and the `Wizard` indicator are an ordered list with `aria-current="step"` and visually hidden 완료/현재 단계/예정 state text, `Breadcrumb` and `SideNav`/`TopBar`/`Footer` navigation render real `ol`/`ul` lists, `Anchor` nests its list by heading level, and `Category` exposes a `radiogroup` with arrow-key selection. `PageIndicator` announces its position instead of rendering empty dots, and interactive dots meet the 24px target size.
- `Wizard footer` is rendered again. The prop was declared as a `ReactNode` but only ever read as a null check, so a custom footer was accepted and then discarded.
- `SideNav` collapsed rail labels use the design system `Tooltip` instead of the native `title` attribute, so they are reachable by keyboard and touch rather than pointer-only.
- `Menubar` drill mode keeps a valid ARIA menu: the back control is a `menuitem` inside the roving order, drill triggers expose `aria-expanded`, and radio runs are grouped.
- Republished the release set to repair the `@lk-design-system/lds-core@0.1.0-rc.0` artifact, which shipped without `dist/` although its export map pointed at `./dist/*`, making every deep component subpath unresolvable for consumers (including `lds-robotics-ui` and this repository's own Storybook). `lds-core`, `lds-theme`, `lds-product`, and the `design-system-core` facade are released as `0.1.0-rc.1`; `lds-robotics-ui` is released as `0.1.0-rc.2` against them from its own repository.
- Accordion and Collapsible collapsed content is now removed from the accessibility tree and tab order (`inert`) and each trigger names its panel via `aria-controls`, closing the benchmark-flagged disclosure defect.
- Cross-entity label overlaps on dense navigation maps: a route's progress label could cover a trajectory's label, and adjacent `FacilityTransition` markers could cover each other's label blocks. Both cases are now coordinated (and gated by story play assertions) when composed under `NavigationAnnotationLayer`.

### Changed

- **Removed `SideNav collapsible`.** The panel no longer renders any internal collapse toggle; the shell's top-bar toggle driving `collapsed`/`onCollapsedChange` is the only supported control. See Migration.
- `AnnotatedImage` region labels are now detection-tool tags: the label is filled with the region's tone colour and attached to the box edge, so a label belongs to its box by colour rather than by proximity. Labels sit outside the top edge by default, fall back inside when the frame leaves no room above, and flip below when another region covers the top strip — overlapping detections (a part inside a whole) no longer stack their labels or truncate them to the small box's width.
- `ChartFrame` header is a two-row anatomy — title with inline meta and vertically centred actions on the first row, description across the second — instead of a three-line text stack with a toolbar floating beside it. `RefreshControl` orders its parts as freshness text, interval select, then an icon-only refresh action, so the corner-most element is the action rather than a passive timestamp (AWS console and Grafana convention).
- `PrimaryDetail detailFooter` is a right-aligned action row in both inline and overlay presentations, matching the Drawer footer it already used in overlay mode.
- Elevation is now governed by how a surface attaches: floating popups keep an all-round shadow, edge-attached overlays clip the shadow to the edge that actually covers content, and in-flow surfaces use a divider instead of a shadow. `SideNav` overlay peek follows this on both `floating` and `docked` surfaces; the rule is recorded in `docs/TOKEN_GOVERNANCE.md`.
- Reworked the communication family around a general AI conversation hierarchy: assistant turns use a borderless document presentation while participant turns read at a glance—the user's own turns use a solid primary bubble (`primary-heavy`/`static-white`, AA in both themes) with a bubble-foot send time and `read` receipt, human-agent turns use a neutral fill bubble, and system events use a centered neutral pill chip (distinct from the blue role badge); `AI`/`상담원` role badges (overridable via `roleBadgeLabel`) name the speaker type, the feed stays chrome-free with a circular icon scroll-to-latest control that carries an unread-count badge (its history control stays a text action so its loading state reads clearly), and the composer exposes generic leading/trailing action slots.
- Added a `compact` presentation to `SourceDisclosure` that renders each source as a single-line, attachment-weight link chip—no card surface, inline disclosure, or availability badge—for contexts where every listed source is expected to be usable, such as citations under a chat answer; the conversation examples cite sources with it and surface message quick-actions as icon-only controls.
- Reworked `EquipmentStatusCard` as a semantic equipment identity, visible status, and labeled-facts card derived from LDS and authoritative status/summary-list references rather than a product-specific ledger row.
- Clarified that pinned product frontends are authoritative only for component/workflow coverage, states, density, and ownership seams—not LDS anatomy, styling, tokens, or public API design.
- Added a canonical `ConnectionBadge connectionState` transport axis and a machine-readable robotics semantic registry that keeps connectivity, freshness, health, operability, authority, command, evidence, review, and urgency independent.

### Migration

- Remove `collapsible` from `SideNav`. Own the collapsed state in the shell and pass `collapsed`/`onCollapsedChange`, then render the toggle at the start of the top bar (`SidebarTrigger` placement for side-first shells, `SideNavToggleButton` placement for header-first shells) with `aria-expanded` and `aria-controls` pointing at the `SideNav` id. Keyboard, focus restore, and the collapsed icon rail are unchanged; only the panel-internal button is gone.
- New imports should use the owning layer subpath. Existing imports from `@lk-design-system/design-system-core` remain compatible during the migration window.
- Replace `ConversationMessage variant="soft|solid"` with `presentation="document|bubble"`; omit it for the role defaults. Replace `sourcePresentation` and source arrays with an explicit `SourceDisclosure` (or other provenance node) passed to the `sources` slot. Move response cancellation to `MessageComposer onStop`.
- Replace `MessageComposer attachmentAction`/`secondaryActions` with `leadingActions`/`trailingActions`.
- Replace `EquipmentStatusCard ringLabel`, `ringCaption`, `tone`, `direction`, `connection`, and `chips` with `status`, `statusTone`, and labeled `details`; compose direction or connection indicators inside detail values.
- Use `ConnectionBadge connectionState="unknown|connecting|connected|degraded|reconnecting|disconnected|failed"` in new code. The legacy `status` prop remains compatible; represent `stale` as freshness evidence outside the badge.
- Nesting a Viewer preset (`Scene3DFrame`, `Map2DCanvas`, `VideoStreamTile`) inside a `CanvasEditorShell` or `Card`: pass `variant="embedded"` instead of insetting the viewport or overriding `border`/`borderRadius` through `style`. For the `DataToolbar` + `DataGrid` + `Pagination` collection pattern, pass `variant="embedded"` on the toolbar and grid instead of stripping each part's perimeter with inline `border:0`/`borderRadius:0`.

## 0.1.0-rc.0 - 2026-07-19

### Added

- Published-package manifests for Core, Theme, Product, Robotics UI, and the legacy compatibility facade. All internal dependencies are pinned to this immutable release-set version.

## 0.1.0 internal milestone (unpublished) - 2026-07-11

This historical workspace milestone predates package publication and is not the
canonical stable `0.1.0` release record.

### Added

- Automated accessibility lifecycle, target-size, API grammar, token hygiene, motion, prompt, story coverage, pixel regression, package artifact, and strict React consumer checks.
- Compiled per-component package subpaths and React 18/19 strict declaration coverage.

### Changed

- Split the package build into tree-shakeable component entries and preserved the `"use client"` boundary in ESM and CJS output.
- Normalized modal focus handling, menu keyboard behavior, field sizing, status semantics, overlay surfaces, copy conventions, and composed layout hierarchy.
- Replaced the oversized traced Instagram asset with a compact equivalent vector.

### Fixed

- Removed accidental runtime dependency pollution and raw JSX/prompt publication.
- Resolved global JSX namespace and intrinsic HTML prop conflicts in public declarations.
- Corrected Dimmer contrast, table numeric alignment, viewer fallback icons, focus trapping, and multiple keyboard interaction gaps.

### Deprecated

- See [the generated deprecation register](docs/DEPRECATIONS.md).
