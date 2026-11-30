# 미래 시설 추가 가이드

V1.1은 시설 데이터와 공통 화면을 분리합니다. 기본 작업 위치는 `js/content.js`와 `js/i18n.js`이며, 새 시설마다 HTML 페이지를 복제하거나 경로 함수를 수정할 필요는 없습니다. 시설별 독자적 인터랙션이나 새 미디어 형식은 별도 구현 범위입니다.

## 먼저 콘텐츠 상태를 정합니다

`planned`는 기획 목록에만 표시하는 시설입니다. `preview`는 외관 이미지와 상세 설명을 실제로 준비한 공개 콘셉트입니다. 초안·승인 상태·권리 상태를 기록하고, 미완성 이미지·영상·음악·3D가 완성된 것처럼 표시하지 않습니다. THE ABYSS의 설정을 다른 시설에 그대로 복사해 그 시설의 세계관으로 만들지 않습니다.

## 1. 목록에 등록합니다

`js/content.js`의 `destinations` 배열에 다음 필드를 가진 객체를 추가합니다. 기존 THE ABYSS와 AERIS 항목이 각각 공개·기획 시설의 실제 예입니다.

| 필드 | 작성 규칙 |
| --- | --- |
| `id` | 고유한 영문 소문자·숫자·하이픈. 공개 후 기존 ID를 바꾸면 링크가 깨지므로 유지 |
| `name` | 시설의 공용 고유명. 현재 필드는 문자열이며 언어별 객체가 아님 |
| `category` | `categories`에 있는 `stay`, `move`, `live`, `heal`, `learn`, `beyond` 중 하나 |
| `status` | `planned` 또는 `preview` |
| `summary` | `en`, `ko`가 모두 있는 짧은 소개 객체 |
| `art` | 기존 카드 도형을 쓸 때의 키: `cloud`, `orbit`, `city`, `heal`, `learn`, `move` |
| `hero` | 공개 외관 이미지의 상대 경로. `preview` 필수 |
| `imageAlt` | `en`, `ko` 이미지 설명 객체. `preview` 필수 |
| `imageWidth`, `imageHeight` | 실제 외관 이미지의 픽셀 크기. 원본 비율에 맞게 입력 |

이미지 파일은 `assets/` 아래 두고 `assets/example.webp` 형태의 상대 경로를 사용합니다. `/assets/...`, 로컬 드라이브 경로, 인증 토큰을 포함한 URL은 넣지 않습니다. 시설 정보와 설명은 일반 텍스트로 작성하며 데이터에 임의 HTML을 삽입하지 않습니다.

기존 분류에 맞는 시설을 추가하는 경우 `categories`나 공통 UI를 바꾸지 않습니다. 새 분류가 실제로 필요하면 `categories`와 양쪽 언어의 분류 표시 문구, 필터 테스트를 함께 검토합니다.

## 2. 공개 상세 데이터를 등록합니다

`preview` 시설은 `facilities` 객체에 같은 ID의 항목이 있어야 합니다. `facilities[id]`의 주요 필드는 아래와 같습니다.

| 필드 | 내용 |
| --- | --- |
| `id` | 목록의 `id`와 같아야 함 |
| `presentation` | 화면에 사용할 번역 키와 통계값 |
| `spaces` | 하나 이상의 공간. 각 항목은 고유 `id`, `name: {en, ko}`, `description: {en, ko}` |
| `technologies` | 기술 항목 배열. 각 항목은 `id`, `name`, `current`, `speculative`; 세 문구 객체 모두 `en`, `ko` 제공 |
| `diagram` | 선택 사항. 현재 `abyss-ring`만 도식 렌더를 지원. 없으면 배치도 없이 공간 설명을 표시 |

`diagram: 'abyss-ring'`은 THE ABYSS의 열린 링 설정을 위한 것입니다. 이를 실제로 쓰는 공간의 `zone`은 도착 허브 `0`, 숙박 `1`, 식사 `2`, 웰니스·전망 `3`입니다. 전혀 다른 형상의 시설에는 설정하지 않습니다. 별도 배치도가 필요해지면 그때 렌더와 대체 설명을 추가합니다.

기술 설명은 현재 확인 가능한 원리인 `current`와 미래의 상상인 `speculative`를 분리합니다. 새 과학적 주장은 신뢰할 수 있는 출처를 확인하고 검증되지 않은 구조·생명 유지·생태 효과를 단정하지 않습니다.

## 3. 시설별 문구를 연결합니다

`presentation`의 필수 필드는 `heroTagKey`, `heroTitleKey`, `heroTextKey`, `designTagKey`, `designTitleKey`, `designTextKey`, `stats`입니다. `Key` 값은 실제 표시 문구가 아니라 `js/i18n.js`의 번역 키 이름입니다.

각 통계는 `{ value, labelKey }` 형태입니다. `value`는 표시값, `labelKey`는 한영 라벨 키입니다. 통계가 필요 없으면 `stats: []`로 둡니다. THE ABYSS의 `300m`·`2126`·`03`은 해당 시설의 설정이므로 다른 시설에 자동으로 복사하지 않습니다.

선택적으로 `editionKey`, `tourTitleKey`, `tourTextKey`, `techTitleKey`, `techTextKey`, `cinemaTitleKey`, `cinemaTextKey`, `statusKey`를 사용할 수 있습니다. `editionKey`가 없으면 시설명을 사용하며, 나머지는 공통 문구를 기본값으로 사용합니다. 새 시설에 “호텔”, THE ABYSS의 제작 현황 등 공통 기본 문구가 맞지 않으면 해당 선택 키를 시설에 맞게 지정합니다.

`js/i18n.js`의 `messages.en`과 `messages.ko`에 같은 키를 추가하고 양쪽 값을 채웁니다. `{count}` 같은 치환자가 있는 경우 양쪽 언어에서 같은 이름을 사용합니다. 공통 공간 수 라벨은 실제 `spaces.length`를 표시하므로 시설마다 숫자를 하드코딩하지 않습니다. 제목에서 의도적인 줄바꿈이 필요하면 기존 방식인 `<br>`만 사용합니다.

## 4. 경로와 이미지 처리를 확인합니다

새 공개 시설은 `#destination/{id}`로 열며 `#destination/{id}/tour`, `/design`, `/tech`, `/cinema`도 지원합니다. THE ABYSS의 기존 `#abyss`, `#tour`, `#design`, `#tech` 링크는 계속 유지합니다. 기획 시설은 ID를 입력해도 공개 상세 페이지로 열리지 않습니다.

카드와 상세 이미지는 `hero` 데이터를 사용합니다. 이미지 실패 시 텍스트 안내를 제공하고, 히어로를 제외한 이미지는 지연 로드합니다. 현재 640·1024·1672px `srcset`은 THE ABYSS에만 연결되어 있습니다. 새 시설의 `hero` 경로를 입력하는 것만으로 반응형 변형이 자동 생성되지는 않습니다. 새 이미지의 용량을 최적화하고, 크기별 후보가 필요하면 `imageMarkup()`의 데이터 대응을 확장합니다.

홈페이지의 대표 히어로와 헤더 링크는 현재 THE ABYSS를 소개하도록 유지됩니다. 새 시설 등록은 대표 시설 변경을 포함하지 않습니다.

## 5. 검증하고 빌드합니다

```powershell
npm test
npm run build
node scripts/serve.mjs --root dist --port 4180
```

다음 항목을 실제 브라우저에서 확인하고 [QA.md](QA.md)에 기록합니다.

- 영어·한국어의 카드, 상세 제목·설명, 대체 텍스트, 도식, 접근성 이름과 제작 상태.
- 목록 필터, 새 상세 해시의 직접 접근·새로고침·뒤로가기와 `/earth-2126/` 하위 경로.
- 모든 공간 버튼과 Next/Previous의 처음·끝 경계, 키보드 포커스와 선택 상태 알림.
- 좁은 화면의 메뉴·긴 제목·버튼·가로 스크롤, 모션 감소와 확대 상태.
- 이미지 로딩·실패 안내, 필수 파일 404와 콘솔 오류.

자동 검사 통과가 실제 화면 검증을 대신하지 않습니다. 공개 준비가 끝난 시설만 `preview`로 전환하고, [배포 문서](DEPLOYMENT.md)에 따라 전용 저장소에 반영합니다. `dist/`는 재생성하며 직접 수정하지 않습니다.
