# EARTH 2126 무료 배포 안내

확인일: 2026-11-30 (Asia/Seoul). **소스 업로드와 GitHub Pages 공개 배포를 완료했습니다.** 운영 주소는 [https://ocusun.github.io/earth-2126/](https://ocusun.github.io/earth-2126/)이며, [전용 저장소](https://github.com/ocusun/earth-2126)에서 소스를 볼 수 있습니다. Pages의 Source는 GitHub Actions입니다.

최초 V1.1 소스 commit은 `deef621ab92d6287cbc6b281249193df51d6e416`입니다. [배포 실행 46341525745](https://github.com/ocusun/earth-2126/actions/runs/46341525745)가 성공했고, build 6초·deploy 9초·전체 22초를 기록했습니다. 공개 주소에서 주요 기능과 모바일 화면도 실제 브라우저로 검증했습니다. 검증 범위와 후속 확인은 [QA.md](QA.md)를 따릅니다.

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

1. 원격 변경 대상은 정확히 `ocusun/earth-2126`입니다. 해당 공개 전용 저장소를 만들고 관리자 쓰기 권한을 확인했습니다.
2. 무료 Pages를 위해 공개 저장소를 사용합니다. 기본 `.gitignore`는 원본 자료인 `docs/reference/`와 `archive/`를 제외하며, 이 자료는 공개 소스와 게시 산출물에 포함하지 않았습니다.
3. 로컬 프로젝트는 `main` 브랜치와 `origin=https://github.com/ocusun/earth-2126.git`을 사용합니다. 원격 저장소를 다시 생성하거나 remote를 덮어쓰지 않습니다.
4. 다음 변경을 올릴 때에도 `git status`, `git diff --cached`로 포함 파일을 검토합니다. 비밀정보와 대용량 제작 원본은 커밋하지 않습니다.

V1.1 소스는 실제 `main`에 반영되어 있습니다. 다음 변경을 로컬 Git으로 반영할 때는 먼저 origin과 원격 변경을 확인하고 사용합니다.

```powershell
git remote -v
git add .
git diff --cached --stat
git diff --cached
git commit -m "Update EARTH 2126 static site"
git push -u origin main
```

기존 원격에 파일이 있으면 먼저 clone 또는 fetch 후 통합합니다. force push는 사용하지 않습니다.

## GitHub Actions 배포

저장소의 **Settings → Pages → Build and deployment → Source → GitHub Actions** 설정을 완료했습니다. `.github/workflows/pages.yml`은 `main`의 사이트 소스 변경과 수동 실행을 지원합니다. 두 작업 모두 `github.repository == 'ocusun/earth-2126'`인 경우에만 실행됩니다. 경로 필터가 있어 README와 `docs/`만 바뀌는 커밋은 사이트를 다시 빌드하지 않습니다.

표준 `ubuntu-latest` runner에서 외부 의존성 설치 없이 검사와 빌드를 수행하고, `dist/`만 Pages 아티팩트로 업로드합니다. 일반 빌드 권한은 `contents: read`이며 배포 작업에만 `pages: write`, `id-token: write`를 부여합니다. 별도 개인 액세스 토큰은 필요하지 않습니다. `github-pages` 환경은 `main`만 배포하도록 보호 규칙을 지정하는 것이 좋습니다.

확인된 공개 주소는 **[https://ocusun.github.io/earth-2126/](https://ocusun.github.io/earth-2126/)** 입니다. 사이트는 `/earth-2126/` 하위 경로를 고려해 상대 자산 경로와 hash 내비게이션을 사용합니다. 공개 URL에서 두 언어, 필터, THE ABYSS 투어, 주요 경로·포커스·새로고침, 모바일 메뉴를 확인했고 브라우저 콘솔 오류·경고는 없었습니다.

앞으로 배포할 때도 Actions의 `build`, `deploy` 성공과 반환 주소를 확인하고 변경된 사용자 흐름을 운영 주소에서 재검증합니다. 최초 실행에는 GitHub 공식 action의 Node20 폐기 관련 호환 경고 2건이 있었으나 빌드와 배포는 성공했습니다. 사이트 콘솔 오류와는 별개이며, 공식 action의 후속 호환 버전 확인을 유지보수 항목으로 남깁니다.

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
