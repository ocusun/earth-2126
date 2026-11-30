# EARTH 2126 | AI Future Studio

2126년 인류가 살아보고 싶은 미래를 탐험하는 정적 한영 웹사이트입니다. V1.1은 V1.0의 네이비·샴페인 골드 디자인과 THE ABYSS 세계관을 유지하면서 시설 데이터, 번역, 화면, 경로를 분리한 공개 버전입니다.

[공개 웹사이트](https://ocusun.github.io/earth-2126/) · [전용 GitHub 저장소](https://github.com/ocusun/earth-2126)

THE ABYSS의 외관 콘셉트, 다섯 공간의 설명·개념도, Technology Lab을 제공합니다. 다른 여섯 시설은 기획 중입니다. 내부 렌더, 영상, 음악, 3D, 예약, 계정, AI 안내원은 아직 제공하지 않습니다.

## 실행

Node.js 22 이상에서 이 프로젝트 폴더를 열고 실행합니다. 외부 의존성이 없어 `npm install`은 필요하지 않습니다.

```powershell
npm start
```

- 로컬: <http://127.0.0.1:4174/>
- GitHub Pages 하위 경로 확인: <http://127.0.0.1:4174/earth-2126/>
- 종료: `Ctrl+C`
- 다른 포트: `npm start -- --port 4180`

V1.1은 JavaScript 모듈을 사용하므로 `index.html`을 파일로 더블클릭하는 방식 대신 HTTP 서버 또는 정적 호스팅을 사용합니다.

## 검사와 게시 산출물

```powershell
npm test
npm run build
node scripts/serve.mjs --root dist --port 4180
```

`npm test`는 번역 키·치환자, 시설 데이터, 필터, 경로, 투어 경계, 이미지 파일과 JavaScript 문법을 검사합니다. 실제 브라우저의 화면·키보드·스크린리더 동작을 검증하는 테스트는 아닙니다.

`npm run build`는 `dist/`를 새로 만들고 `index.html`, `css/`, `js/`, `assets/`, `.nojekyll`만 복사합니다. 개발문서·원본 기획 자료·스크립트·Git 메타데이터는 게시하지 않습니다. 위 산출물 미리보기 주소는 <http://127.0.0.1:4180/earth-2126/>입니다.

## 현재 상태

| 항목 | 상태 |
| --- | --- |
| 공통 UI·시설 데이터·번역·경로 분리 | 구현 |
| 영어·한국어 본문·aria·메타·alt·도식 전환 | 구현 |
| 모바일 전체 메뉴, 본문 바로가기, 투어 포커스 유지 | 구현 |
| 반응형 WebP·지연 로딩·이미지 오류 안내 | 구현 |
| 알 수 없는 경로의 복귀 화면 | 구현 |
| Node 자동 검사 11개·정적 빌드 | 통과 |
| 산출물 HTTP 응답 검사 14개 | 통과, 실제 브라우저 검증은 별도 |
| 로컬 서버·Pages workflow | 구현, 실제 Actions 검사·빌드·배포 성공 |
| 전용 GitHub 저장소 | `ocusun/earth-2126`에 소스 업로드 완료 |
| 운영 사이트의 실제 브라우저 검증 | 주요 탐험·한영·투어·키보드·경로 복구 확인, 콘솔 오류·경고 없음 |
| 반응형 화면 확인 | 320·375·390·768·1440px 가로 넘침 없음, 전체 메뉴 표시 확인 |
| GitHub Pages 공개 | 완료: https://ocusun.github.io/earth-2126/ |

최초 공개 소스 커밋은 `deef621ab92d6287cbc6b281249193df51d6e416`이며, [최초 Pages 실행](https://github.com/ocusun/earth-2126/actions/runs/46341525745)이 성공했습니다. 운영 사이트에서 발견한 영어 단수 문구와 이전 모듈이 캐시에 남는 문제도 수정했습니다. 최종 코드 `823a06f02b6d0c0e11d82917ed51a54f82586a91`의 [배포 실행](https://github.com/ocusun/earth-2126/actions/runs/46384608466)이 26초에 성공했고, 실제 화면의 `1 destination` 표기와 콘솔 오류·경고 없음을 재확인했습니다.

초기의 로컬 HTTP 접속 시간 초과와 파일 URL 정책 제한은 이전 시도 이력이며, 이후 공개 HTTPS 사이트에서 실제 브라우저 검증을 진행했습니다. 스크린리더 실사용, 200% 확대, 저장소 차단, 느린 네트워크·이미지 실패, 모션 감소와 Lighthouse 점수는 아직 검증하지 않았습니다. 최종 실행 결과와 미검증 범위는 [QA 기록](docs/QA.md)을 따릅니다.

## 문서

- [프로젝트 기준·구조·V1.1 변경 사항](docs/PROJECT.md)
- [새 미래 시설 추가](docs/ADDING_DESTINATIONS.md)
- [GitHub Pages 무료 배포](docs/DEPLOYMENT.md)
- [검증 결과와 남은 확인](docs/QA.md)
- [개발 로드맵](docs/ROADMAP.md)
- [작업 지침](AGENTS.md)

추가 유료 서비스는 도입하지 않았습니다. 원격 변경은 `ocusun/earth-2126`만 대상으로 하며, 다른 저장소는 수정하지 않습니다. 원본 기획서와 디자인 바이블은 로컬 `docs/reference/`에 보관하고 기본적으로 Git 추적에서 제외합니다.
