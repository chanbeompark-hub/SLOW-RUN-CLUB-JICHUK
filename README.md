# 지축 슬로우 조깅 러닝클럽

1986피트니스 지축점을 중심으로 창릉천 약 3km를 함께 달리는 슬로우 조깅 커뮤니티의 참가 모집 웹사이트입니다.

## 로컬 실행

```bash
npm install
npm run dev
```

브라우저에서 Vite가 안내하는 로컬 주소를 엽니다.

## 테스트와 빌드

```bash
npm test -- --run
npm run build
```

빌드 결과는 `dist` 폴더에 생성됩니다.

## 운영 정보 수정

세션 안내, 코스 정보, 네이버폼 공개 주소는 [`src/config/site.js`](src/config/site.js)에서 관리합니다.

웹사이트에는 참가자용 공개 주소를 사용해야 합니다.

```text
https://form.naver.com/response/1FOHds8DVml
```

`https://form.naver.com/edit/...` 형태의 운영자 편집 주소를 웹사이트에 넣지 마세요.

## Cloudflare Pages 배포

GitHub 저장소를 Cloudflare Pages와 연결한 뒤 다음 값을 사용합니다.

- Framework preset: `Vite`
- Build command: `npm run build`
- Build output directory: `dist`

## 공개 전 확인

- 네이버폼 제목의 `[사본]`, `111111111` 문구 제거
- 네이버폼 소개를 `지축 슬로우 조깅 러닝클럽` 내용으로 수정
- 실제 휴대전화에서 네이버폼 공개 응답 링크 확인
- 세션 날짜와 시간이 확정되면 `src/config/site.js` 수정
