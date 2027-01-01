# 대구경북족구매거진 공식 안내 홈페이지

네이버 밴드 [대구경북족구매거진](https://www.band.us/band/59244657/post)(2016년 1월 3일 개설)의 공식 소개, 2026년 대회결과·부별 시상내역 아카이브, 15개 게시판 바로가기, 연간 익명 활동 리포트를 제공하는 정적 홈페이지입니다.

## 개인정보 보호 정책 (미공개)

해당 밴드는 **초대 전용 비공개 밴드**이므로, 공개 홈페이지에는 아래 개인정보를 일절 포함하지 않았습니다.
- 멤버 명단 / 닉네임 / 출석 개인별 랭킹 미공개
- 2026 정회원 · 특별회원 개별 명단 미공개 (익명 인원 수만 표기)
- 족구인 영업장 대표자·연락처·주소 미공개 (밴드 내 열람 안내만 표기)
- 대회결과는 공식 대회의 **팀명 기준** 시상내역만 공개

## GitHub Pages 배포 안내

- 요청 도메인: `https://dggbjokgu.github.io/` (`CNAME` 파일 및 메타데이터 반영 완료)
- 지정 저장소: `https://github.com/parkyoseob/tkgbjokgumagazine.git`

> **GitHub Pages 주소 참고**
> - `parkyoseob/tkgbjokgumagazine` 저장소에서 GitHub Pages를 활성화하면 기본 주소는 `https://parkyoseob.github.io/tkgbjokgumagazine/`가 됩니다. (이 주소를 사용하실 경우 `CNAME` 파일을 삭제해 주세요.)
> - `https://dggbjokgu.github.io/` 주소를 그대로 사용하시려면 GitHub에서 **`dggbjokgu` Organization(또는 계정)**을 생성한 뒤 **`dggbjokgu/dggbjokgu.github.io`** 저장소에 본 파일들을 배포해야 합니다.

## 파일 구성

- `index.html` — 메인 구조, 메타데이터 및 밴드 연결
- `styles.css` — PC·태블릿·모바일 반응형 에디토리얼 디자인
- `app.js` — 대회결과 검색/필터, 15개 게시판 필터, 월별 통계 차트, 모바일 메뉴
- `data.js` — 2026년 공개용 익명 집계 데이터 및 59개 대회(34개 부별 시상내역) JSON
- `CNAME` — `dggbjokgu.github.io`

별도 빌드 도구나 서버 설정 없이 정적 호스팅(GitHub Pages 등)에 바로 게시할 수 있습니다.
