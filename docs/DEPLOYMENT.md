# EARTH 2126 무료 배포 안내

확인일: 2026-11-30 (Asia/Seoul). `ocusun/earth-2126` 공개 전용 저장소와 관리자 쓰기 권한이 확인되었고, Pages의 Source를 GitHub Actions로 저장했습니다. 소스 업로드와 첫 운영 배포를 진행 중입니다.

## 로컬 실행과 빌드

Node.js 22 이상이 필요합니다. 외부 npm 의존성이 없어 `npm install`이나 `npm ci`는 필요하지 않습니다.

```powershell
npm test
npm start
```

로컬 주소는 `http://127.0.0.1:4174/`입니다. GitHub 프로젝트 경로 검증에는 `http://127.0.0.1:4174/earth-2126/`를 사용합니다. 서버는 loopback에서만 수신합니다. 종료는 Ctrl+C입니다.

```powershell
npm run build
node scripts/serve.mjs --port 4174 --root dist
```

다른 포트는 `npm start -- --port 4180`으로 지정할 수 있습니다. `PORT` 환경 변수도 지원합니다. `--root`는 실행 시 현재 폴더를 기준으로 해석합니다. 지정하지 않으면 프로젝트 폴더를 제공합니다.

빌드는 `dist/`만 교체합니다. 먼저 필수 입력을 검사한 뒤 `index.html`, `css/`, `js/`, `assets/`를 복사하고 빈 `.nojekyll`을 생성합니다. 원본 기획서, 디자인 바이블, 개발문서, 스크립트, Git 메타데이터는 게시 산출물에 포함하지 않습니다. 입력의 심볼릭 링크와 프로젝트 밖을 가리키는 `dist`는 거부합니다.

## 전용 저장소 연결

연결된 GitHub 계정은 `ocusun`입니다. 최초 조회는 404였지만 사용자가 로그인·저장소 생성을 완료한 후 공개 `ocusun/earth-2126`(ID 1477271658), 기본 브랜치 `main`, 관리자 쓰기 권한을 확인했습니다. 다른 저장소는 변경하지 않았습니다.

1. GitHub에서 정확히 `ocusun/earth-2126`을 확인합니다. 기존 저장소가 있으면 해당 저장소에 대한 접근 권한을 연결합니다. 없으면 전용 저장소를 생성합니다.
2. GitHub Free에서 무료 Pages를 사용하려면 저장소를 공개로 생성합니다. 기획서와 디자인 바이블 등 원본 자료는 권한 검토 후 공개합니다. 기본 `.gitignore`는 `docs/reference/`를 제외합니다.
3. 이 프로젝트 폴더에는 `main` 브랜치의 독립 Git 저장소를 초기화하고 `origin`을 `https://github.com/ocusun/earth-2126.git`으로 설정했습니다. 이는 연결 대상 설정이며 원격 접근 성공을 뜻하지 않습니다. 다시 초기화하거나 remote를 덮어쓰지 않습니다.
4. 최초 게시 전에 `git status`, `git diff --cached`로 포함 파일을 검토합니다. `docs/reference/`, 비밀정보, 대용량 제작 원본이 포함되지 않았는지 확인합니다.

이미 실행한 로컬 준비는 `git init -b main`과 origin 등록입니다. 아래의 첫 조회 명령으로 대상을 확인한 뒤, 저장소 생성·접근 가능 상태에서 나머지 명령을 실행합니다. commit과 push는 아직 실행하지 않았습니다.

```powershell
git remote -v
git add .
git diff --cached --stat
git diff --cached
git commit -m "Prepare EARTH 2126 static site and Pages deployment"
git push -u origin main
```

기존 원격에 파일이 있으면 먼저 clone 또는 fetch 후 통합합니다. force push는 사용하지 않습니다.

## GitHub Actions 배포

저장소의 **Settings → Pages → Build and deployment → Source → GitHub Actions**를 선택합니다. 준비된 `.github/workflows/pages.yml`은 `main` push와 수동 실행을 지원합니다. 두 작업 모두 `github.repository == 'ocusun/earth-2126'`인 경우에만 실행됩니다.

표준 `ubuntu-latest` runner에서 외부 의존성 설치 없이 검사와 빌드를 수행하고, `dist/`만 Pages 아티팩트로 업로드합니다. 일반 빌드 권한은 `contents: read`이며 배포 작업에만 `pages: write`, `id-token: write`를 부여합니다. 별도 개인 액세스 토큰은 필요하지 않습니다. `github-pages` 환경은 `main`만 배포하도록 보호 규칙을 지정하는 것이 좋습니다.

기본 배포 예정 주소는 **https://ocusun.github.io/earth-2126/** 입니다. 실제 배포 성공으로 확인된 주소는 아닙니다. 사이트는 `/earth-2126/` 하위 경로를 고려해 상대 자산 경로와 hash 내비게이션을 사용합니다.

첫 실행 후 Actions에서 `build`, `deploy` 성공과 Pages가 반환한 주소를 확인합니다. 해당 주소에서 영·한 전환, 새로고침, THE ABYSS 투어, 모바일 메뉴, 이미지, 키보드 탐색 및 네트워크 오류를 다시 확인합니다. 실패한 실행을 해결하지 않은 채 배포 완료로 기록하지 않습니다.

## 브랜치 배포를 선택하는 경우

무빌드 정적 사이트는 브랜치 배포도 가능합니다. 게시 위치는 해당 브랜치의 **`/` 또는 `/docs`**만 선택할 수 있고 `/dist`는 직접 선택할 수 없습니다. Jekyll 처리를 끄려면 게시 소스 최상위에 빈 `.nojekyll`을 둡니다. 이 프로젝트는 개발문서를 산출물과 분리하기 위해 기본적으로 Actions에서 `dist/`만 배포합니다. 두 방식을 동시에 활성화하지 않습니다.

## 무료 운영 범위

GitHub Pages는 정적 HTML/CSS/JavaScript 호스팅입니다. 초기 공개 전시, 브라우저 내 상호작용과 3D 표현에 적합합니다. 로그인·결제·서버에서 실행하는 AI 생성 등에는 별도 서비스가 필요하므로 도입 전 비용과 범위를 확인합니다.

- GitHub Free의 Pages는 공개 저장소에서 제공됩니다. 표준 GitHub 호스팅 runner는 공개 저장소 및 Pages에서 무료입니다. 대형 유료 runner, 유료 서비스, 유료 도메인은 구성하지 않았습니다.
- 게시 사이트 한도는 1 GB, 월 대역폭은 100 GB soft limit, Pages 배포 제한은 10분입니다. Actions artifact 보관 기간은 1일로 최소화합니다. 추가 저장공간 구매나 과금 설정 변경은 하지 않습니다.
- 영상·음악·3D 제작 원본 대신 웹용 최적화 파일을 게시합니다. Git LFS는 Pages 사이트에서 사용할 수 없습니다. 사용량이 커지면 현황을 확인하고 비용 발생 전에 별도 승인받습니다.
- GitHub Pages는 주로 상거래 또는 상용 SaaS 제공을 위한 무료 호스팅으로 사용할 수 없습니다. 향후 거래·서비스 기능을 추가할 때 호스팅 조건을 다시 검토합니다.

## 공식 참고 자료

- [GitHub Pages 개요와 프로젝트 주소](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)
- [게시 소스 설정과 브랜치 폴더 제한](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [사이트 생성과 .nojekyll](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
- [GitHub Actions를 이용한 Pages 배포](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
- [Checkout action 공식 사용법](https://github.com/actions/checkout)
- [Setup Node.js action 공식 사용법](https://github.com/actions/setup-node)
- [Pages 용량·사용 제한](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- [GitHub Actions 과금](https://docs.github.com/en/billing/concepts/product-billing/github-actions)
- [Git LFS와 Pages 제한](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-git-large-file-storage)
