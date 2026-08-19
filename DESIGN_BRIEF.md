# Design Brief

## Product job

지축·삼송 생활권의 러닝 입문자가 슬로우 조깅의 목적과 첫 세션 운영 방식을 이해한 뒤 네이버폼으로 참가를 신청하도록 한다. 신청자는 이름과 연락처를 남기고, 운영자는 문자로 첫 일정과 집결 정보를 안내한다.

## Direction

웜 아이보리 바탕 위에 형광 주황 3km 코스 라인이 페이지의 정보 순서를 연결하고, 큰 Pretendard 한글 문장과 비대칭 여백으로 빠른 기록보다 오래 이어지는 운동의 리듬을 보여주는 밝은 원페이지 랜딩 사이트다.

## Brand reading

- Immutable identity: `1986 FITNESS`, 지축점, 창릉천, 회원 우선·비회원 신청 가능, 문자 안내, 약 3km 예정 코스.
- Repeatable shapes/materials: 지축에서 삼송까지 이어지는 한 줄, 출발·도착 원형 마커, 형광 주황 면과 차콜 선, 러닝 기록을 연상시키는 작은 숫자·영문 라벨.
- Existing inconsistencies to remove: 레퍼런스의 어두운 배경과 원흥·창릉천 세션 정보, 전달된 네이버폼의 `[사본]` 및 `111111111` 제목 표기.
- Media provenance: 사용자가 제공한 `KakaoTalk_20241203_163711439_06 - 복사본.jpg`는 1986피트니스 지축점 유산소존의 실제 공간 사진이다. 추가로 사용자가 직접 제공하고 공개 웹사이트 반영을 요청한 러닝 인물 사진 4장을 웹용 파생 이미지로 최적화해 사용한다. 모든 미디어는 프로젝트 내부에서만 제공하며 외부 사진은 핫링크하지 않는다. 코스 라인은 프로젝트에서 직접 만든 SVG/CSS 그래픽을 사용한다.
- Typography: Pretendard 400/600/700/800. 한글 본문 가독성과 굵기 범위가 좋고, 친근하면서도 운동 브랜드에 필요한 단단한 제목 표현이 가능하다. Gmarket Sans는 더 둥글고 교실형 인상이 강해 이번 방향에서는 사용하지 않는다.

## Reference evidence

### Reference A — 1986 RUN CLUB

- Source: `https://runclub-1986.zesty-ray-9816.chatgpt.site/?v=2#join`
- Checked on: 2026-08-19
- Exact screen inspected: 1280×720 첫 화면, 전체 DOM의 OUR STORY / HOW WE RUN / FIRST SESSION / RECORD 섹션, 신청 CTA 상태.
- Audience: 1986피트니스 러닝 입문자 및 커뮤니티 참가자.
- Observable rules: 큰 한글 약속 → 증거/장소 → 네 단계 진행 방식 → 세션 정보 → 반복 CTA 순서, 강한 명도 대비, 첫 화면 CTA 노출, 01–04 숫자 진행 구조.
- Adapt: 섹션 순서, 큰 한글 카피, 한 개의 주요 CTA, 네 단계 달리기 서사.
- Do not copy: 어두운 녹색/라임 팔레트, 원흥 정보, 사진·포스터, 정확한 레이아웃과 원문 카피.

### Reference B — Magic UI Animated Beam

- Source: `https://magicui.design/docs/components/animated-beam`
- Checked on: 2026-08-19
- Exact component inspected: Animated Beam 기본 Preview와 단방향·양방향·다중 입력/출력 예시 목록.
- Observable rules: 서로 떨어진 지점을 곡선 경로로 연결하고, 경로 위 움직임이 출발과 도착의 관계를 한눈에 설명한다. 재시작 상태가 있으며 빛의 이동이 기능적 관계를 강조한다.
- Adapt: 지축 출발점과 삼송 도착점을 연결하는 단방향 SVG 선, 짧은 선 그리기와 이동 점 애니메이션.
- Do not copy: 컴포넌트 코드, 글로우 스타일, 데모 노드, 라이브러리 의존성과 제품 통합 맥락.

### Reference C — 1986피트니스 지축점 유산소존

- Source: 사용자 제공 로컬 이미지 `C:\Users\박찬범\Downloads\지축점 운영 변경 5월부터\지축\KakaoTalk_20241203_163711439_06 - 복사본.jpg`
- Checked on: 2026-08-19
- Exact image inspected: 창가를 따라 스텝밀·사이클·러닝머신이 길게 이어지는 세로 사진, 밝은 자연광, 베이지 바닥 반사, 원근감 있는 천장 조명.
- Provenance: 사용자가 1986피트니스 지축점 유산소존 사진으로 제공했으며 이번 웹사이트 사용을 요청했다.
- Adapt: 실제 지축점에서 운동이 시작된다는 공간 증거, 기구 행렬의 긴 원근감, 밝은 실내 톤.
- Do not alter or duplicate: 사람을 확대하거나 새 인물을 합성하지 않고, 사진을 다른 위치에서 반복 사용하지 않는다.
- Risk to verify: 데스크톱 가로 크롭에서 운동기구 행렬이 남는지, 모바일 세로 크롭에서 텍스트와 얼굴이 겹치지 않는지, 이미지가 정확히 한 번 렌더링되는지 확인한다.

### Reference D — 사용자가 제공한 실제 러닝 인물 사진 4장

- Source: 사용자 제공 로컬 이미지 `20251108 스타기부런-109.jpg`, `a602E (17).jpg`, `KakaoTalk_20250627_215650329_01.jpg`, `KakaoTalk_20250702_201121700_28.jpg`.
- Checked on: 2026-08-19
- Exact images inspected: 미소 짓는 10km 참가 장면, 러닝 전 준비 장면, 녹지 코스에서 달리는 장면, 여러 참가자와 함께 달리는 장면.
- Provenance: 사용자가 커뮤니티 운영자의 실제 러닝 모습으로 제공했고 이번 공개 웹사이트 반영을 요청했다.
- Adapt: 사람의 표정·러닝 동작·함께 달리는 분위기를 작은 비대칭 사진 스트립으로 보여줘 운영자의 경험과 참여 동기를 증명한다.
- Do not alter or overstate: 대회 기록이나 지도 자격처럼 사진만으로 확인할 수 없는 주장을 추가하지 않고, 인물을 합성하거나 신체를 변형하지 않는다.
- Risk to verify: 각 프레임에서 얼굴과 달리는 동작이 잘리지 않는지, 이미지 용량이 과하지 않은지, 모바일 2×2 구성에 가로 넘침이 없는지 확인한다.

## Reference synthesis

- Structure comes from: 1986 RUN CLUB의 약속 → 이야기 → 장소 → 진행 방식 → 신청 순서.
- Interaction comes from: 1986 RUN CLUB의 반복 신청 CTA와 외부 폼 새 창 안내.
- Visual tone comes from: 레퍼런스의 강한 타이포 대비를 밝은 아이보리·형광 주황·차콜로 반전한 편집형 구성.
- Hook/copy energy comes from: 짧은 긴장 문장과 크게 강조된 장소·행동 단어.
- Motion/media behavior comes from: Magic UI Animated Beam의 두 지점 연결 원리를 3km 코스 선으로 축소한 입장 시퀀스.
- Owned media proof comes from: 실제 1986피트니스 지축점 유산소존 사진을 히어로 직후 한 번 배치하고, 실제 러닝 사진 4장을 슬로우 조깅 설명 뒤에 작게 이어 실내 준비·운영자 경험·야외 커뮤니티를 연결한다.
- The final screen will not copy: 레퍼런스 로고, 사진, 포스터, 원흥 정보, 어두운 색상, Magic UI 소스 또는 완성 레이아웃.

## Reference implementation map

| Reference evidence | Extracted principle | Local component | Motion/state | Mobile translation | Acceptance evidence |
|---|---|---|---|---|---|
| 1986 RUN CLUB 1280px hero | 큰 약속과 CTA를 첫 화면에서 동시에 노출 | `Hero.jsx` | 제목·코스·CTA 순차 등장 | 코스 패널을 제목 아래 가로 스트립으로 재배치 | 1280×720과 390×844 캡처에서 CTA 노출 확인 |
| 1986 RUN CLUB HOW WE RUN | 01–04 번호로 참여 과정을 빠르게 스캔 | `RouteJourney.jsx` | 마커 호버 시 주황 면 확장 | 세로 타임라인으로 변형하고 현재 순서 선을 왼쪽에 배치 | 데스크톱 코스 섹션 캡처 및 390px DOM 재배치 확인 |
| 1986 RUN CLUB FIRST SESSION | 세션 사실과 신청 행동을 한 영역에 결합 | `FirstSession.jsx` | CTA 호버/포커스와 링크 유효·무효 상태 | 신청 CTA를 하단 고정 컨트롤로 반복 | 공개 링크 5개 확인, 빈 링크 상태 테스트 통과, 세션 캡처 확인 |
| Magic UI Animated Beam preview | 출발·도착 관계를 움직이는 경로로 설명 | `Hero.jsx`의 `CourseLine` SVG | 900ms 선 그리기 후 이동 점 4.8s 반복 | 곡선 진폭을 줄이고 텍스트 충돌 없는 낮은 스트립으로 변형 | `route-draw` computed animation과 1280px 코스 캡처 확인 |
| 지축점 유산소존 세로 사진 | 실제 공간을 한 번 보여줘 지축점 정체성을 증명 | `ClubOrigin.jsx` | viewport 진입 시 사진 scale 1.03 → 1, 캡션 y 12px → 0 | 데스크톱 16:7 가로 크롭에서 모바일 4:5 세로 크롭으로 변경 | 이미지 1회 렌더링 테스트와 1280px·390px 캡처 |
| 실제 러닝 인물 사진 4장 | 사람의 표정과 동작으로 함께 달리는 분위기를 증명 | `RunningTogether.jsx` | 각 사진이 70ms 간격으로 y 14px → 0; hover/focus-within 시 1.025 확대 | 데스크톱 4열 비대칭 리듬을 모바일 2×2 모자이크로 변환 | 이미지 4회 렌더링 테스트, 파일 크기, 1280px·390px 크롭 캡처 |

## Signature composition and component

- Signature composition: 첫 화면의 왼쪽 대형 카피와 오른쪽 3km 코스 필드를 비대칭으로 맞물리고, 형광 주황 라인이 다음 섹션의 번호 체계까지 시각적으로 이어지는 편집형 스플릿.
- Signature component: 지축 출발·삼송 방향·약 3km·편안한 페이스를 하나의 경로 안에 담는 `CourseLine`. 단순 지도 대신 확정된 사실만 보여주며, 움직이는 점은 빠른 속도가 아니라 꾸준한 전진을 상징한다.

## Motion storyboard

| Beat | Trigger | Elements | From → to | Duration/ease | Purpose | Reduced motion |
|---|---|---|---|---|---|---|
| Assemble the route | 첫 로드 | 코스 선, 출발/도착 마커 | stroke 0 → 100%, scale .85 → 1 | 900ms cubic-bezier(.22,1,.36,1) | 지축과 삼송의 관계를 즉시 설명 | 완성된 선과 마커를 즉시 표시 |
| Reveal the promise | 코스 선 시작 140ms 후 | eyebrow, H1, 설명, CTA | y 18px/opacity 0 → 원위치/1 | 520ms ease-out, 80ms stagger | 약속에서 행동까지 읽는 순서를 만든다 | 모두 즉시 표시 |
| Continue the journey | 섹션 viewport 진입 | 섹션 라벨, 제목, 본문 | y 16px/opacity .2 → 원위치/1 | 440ms ease-out | 같은 호흡으로 다음 정보를 읽게 한다 | 최종 상태로 표시 |
| CTA feedback | hover/focus | 버튼 면, 화살표 | y 0 → -3px, 화살표 x 0 → 4px | 180ms ease-out | 클릭 가능성과 방향을 확인 | 위치 이동 없이 색/윤곽 변화 |
| Route marker feedback | hover | 번호 마커와 라인 | 주황 점 12px → 18px | 180ms ease-out | 진행 단계와 경로 관계를 강조 | 크기 변화 없이 대비 유지 |

## Tokens

- Font: Pretendard, `-apple-system`, `BlinkMacSystemFont`, `system-ui`, sans-serif.
- Text colors: charcoal `#1D1B17`, muted `#625E55`, inverse `#FFFDF6`.
- Surface colors: warm ivory `#FFF9ED`, paper `#FFFDF7`, apricot `#FFE7D2`, charcoal `#1D1B17`.
- Accent and semantic colors: fluorescent orange `#FF5A00`, deeper orange `#D94700`, safe focus blue `#155EEF`.
- Spacing steps: 4, 8, 12, 16, 24, 32, 48, 72, 96, 128px.
- Radius: 0px for editorial sections, 6px for controls and compact labels, 999px only for route markers.
- Border and shadow: 1px charcoal lines; one low warm shadow for the fixed mobile CTA, no repeated card shadows.
- Motion: 180ms microinteractions, 440–520ms reveals, 900ms route assembly, `cubic-bezier(.22,1,.36,1)`.

## Copy ladder

1. Tension: `빨리 달려야 운동일까요?`
2. Promise: `천천히 달려도, 우리는 계속 달립니다.`
3. Proof: 지축역 인근 창릉천, 삼송 방향 약 3km, 몸 상태 확인과 준비운동, 문자 일정 안내.
4. Choice: 회원 우선·비회원 신청 가능, 러닝 입문자 환영.
5. Action: `첫 슬로우 조깅 신청하기`; 낮은 부담의 대안은 `우리가 달리는 방식` 앵커 이동.

## Screen priorities

1. 커뮤니티의 약속과 참가 신청 행동.
2. 슬로우 조깅의 안전 원칙과 약 3km 코스.
3. 첫 세션 운영 정보와 네이버폼 외부 이동 안내.

## Behavior that must remain unchanged

- 신청 CTA는 `https://form.naver.com/response/1FOHds8DVml`을 새 창에서 연다.
- 날짜·시간은 `신청 후 문자 안내`로만 표시한다.
- 회원 우선·비회원 신청 가능 사실을 유지한다.
- 링크가 없거나 안전하지 않으면 `신청서 준비 중` 비활성 상태를 표시한다.

## Anti-template decisions

- Generic pattern being rejected: 같은 크기의 둥근 흰색 카드 반복, 사진 없는 거대한 빈 히어로, 주황색을 버튼에만 사용하는 랜딩 템플릿.
- Project-specific replacement: 지축–삼송 3km 코스 라인이 첫 화면·진행 단계·신청 흐름을 연결하고, 주황색을 경로·대형 단어·CTA 면에 모두 사용한다.

## Responsive and motion contract

- Viewports: 320 / 360 / 390 / 430 / desktop
- Desktop media behavior: 2열 비대칭 hero에서 코스 그래픽을 오른쪽 42% 영역에 배치하고, 유산소존 사진은 히어로 직후 16:7 비율의 단일 와이드 프레임으로 보여준다.
- Mobile media behavior: 코스 그래픽을 제목 아래 스트립으로 이동하고, 유산소존 사진은 4:5 세로 프레임과 중앙 우측 초점으로 바꾸며, 헤더 메뉴를 숨기고 하단 고정 신청 버튼을 제공한다.
- Running photo behavior: 러닝 사진은 데스크톱에서 네 개의 작은 세로 프레임을 높이 차가 있는 스트립으로 배치하고, 모바일에서는 2×2 모자이크로 재배치한다. 각 사진은 얼굴과 달리는 동작을 위한 개별 `object-position`을 갖는다.
- Poster or failure fallback: 사진 프레임의 아이보리/차콜 배경과 `1986 FITNESS JICHUK · CARDIO ZONE` 캡션이 남아 이미지 로딩 실패 시에도 공간의 역할을 설명한다.
- Text-safe zone: 모든 설명 문구는 사진 밖의 하단 캡션에 배치하고 사진 위에는 작은 주황 라벨만 둔다.
- Scroll reveal grammar: 각 섹션의 라벨 → 제목 → 본문 순서, 동일한 y/opacity 변화만 사용한다.
- Reduced-motion final state: 모든 콘텐츠와 완성된 코스 선을 즉시 표시하고 이동·반복 애니메이션을 제거한다.
- Text-clipping viewports: 320, 360, 390, 430px에서 H1과 `신청 후 문자 안내` 문구의 줄바꿈과 버튼 폭을 직접 확인한다.

## Verification captures

- 1280×720 첫 화면: 약속, CourseLine, 신청 CTA가 한 화면에 노출됨을 브라우저 캡처로 확인했다.
- 1280px 대표 흐름: 슬로우 조깅 원칙, 네 단계, 첫 세션을 앵커 이동 후 각각 캡처해 한글 줄바꿈과 정보 위계를 확인했다.
- 390×844 첫 화면: 코스 스트립과 하단 고정 CTA가 모바일 순서로 재배치됨을 확인했다.
- 320/360/390/430px DOM 측정: 네 너비 모두 `scrollWidth <= clientWidth`가 참이고 하단 고정 CTA가 표시됐다.
- 지축점 사진: 원본 1080×1440 이미지가 정확히 1회 렌더링되고, 데스크톱에서는 1165×510 와이드 프레임, 모바일에서는 4:5 프레임과 `58% 50%` 초점으로 표시됨을 캡처와 DOM 측정으로 확인했다.
- 러닝 인물 사진: 제공 원본 4장을 720px 폭 JPEG 파생본으로 최적화해 총 476KB로 줄였다. 데스크톱은 각 277×347px 비대칭 4열, 모바일은 2×2 모자이크로 표시되며 네 사진의 얼굴과 달리는 동작을 직접 확인했다.
- 정상/오류 상태: 공개 네이버폼 링크 5개와 `/edit/` 링크 0개를 브라우저에서 확인했고, 빈 링크 비활성 상태·사진 렌더링·섹션 번호 순서를 포함한 자동 테스트 12개가 통과했다.
- 모션 증거: 코스 선의 computed animation name이 `route-draw`이며, 이동 점 4.8초 반복과 `prefers-reduced-motion` CSS 규칙이 적용됨을 확인했다.
- 폰트: 로컬 번들 Pretendard 400과 800 모두 `document.fonts.check()`가 참이다.
- 콘솔: 경고와 오류가 0개다.
