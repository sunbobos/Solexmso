# GitHub Pages 배포 메모

이 저장소는 GitHub Actions 워크플로(`.github/workflows/pages.yml`)로 프론트엔드(`frontend/`)를 빌드해
GitHub Pages에 배포합니다. `main` 브랜치에 푸시하면 자동으로 빌드·배포됩니다(수동 실행은 Actions 탭 → Run workflow).

## 현재 배포 주소

- https://sunbobos.github.io/Solexmso/

## 원본 소스에서 바뀐 부분 (2곳, `pages.yml`만)

1. `VITE_BASE`를 `actions/configure-pages`의 `base_path` 출력에서 받아오도록 변경했습니다.
   - 원본은 `VITE_BASE: /` 고정이라 `sunbobos.github.io/Solexmso/` 같은 하위 경로 배포에서
     `/assets/...` 경로가 404가 되는 문제가 있었습니다.
   - `base_path`는 하위 경로일 때 `/Solexmso`(끝 슬래시 없음)로 오기 때문에,
     `index.html`의 `%BASE_URL%images/...` 조합이 깨지지 않도록 `format('{0}/', ...)`로 슬래시를 붙였습니다.
   - 커스텀 도메인(`solexmso.co.kr`)을 연결하면 `base_path`가 빈 값이 되어 자동으로 `/`가 됩니다.
2. `actions/configure-pages` 단계를 빌드 단계 앞으로 옮겼습니다(빌드 시 `base_path` 출력을 쓰기 위해).

프론트엔드 소스(`frontend/src`, `index.html`)와 백엔드는 원본 그대로입니다.

## 커스텀 도메인(solexmso.co.kr) 전환 순서

현재 `solexmso.co.kr`은 기존 저장소(김창환 님 쪽) Pages에 연결되어 있어 이 저장소에서 동시에 쓸 수 없습니다.
아래 순서로 옮깁니다.

1. 기존 저장소: Settings → Pages → Custom domain 비우고 Save(도메인 해제). DNS 레코드는 그대로 둡니다.
2. 이 저장소: Settings → Pages → Custom domain에 `solexmso.co.kr` 입력 후 Save.
   - 소스에 `CNAME` 파일을 넣지 않아도 GitHub이 저장소에 CNAME을 자동 생성합니다.
   - GitHub Pages IP를 가리키는 A 레코드(185.199.108~111.153)와 `www` CNAME은 그대로 쓰면 됩니다.
3. DNS 전파 후 Enforce HTTPS를 켭니다(인증서 발급까지 수십 분 걸릴 수 있음).
4. 전환 후에는 `base_path`가 빈 값이 되어 자동으로 루트(`https://solexmso.co.kr/`) 기준으로 빌드됩니다.
   커스텀 도메인 저장 시 자동으로 다시 배포되며, 필요하면 Actions에서 Run workflow로 한 번 더 실행합니다.

## 참고

- `frontend/index.html`에 `<meta name="robots" content="noindex, nofollow">`가 있습니다.
  임시 `github.io` 주소를 검색에 노출하지 않으려는 설정으로 보이며, 정식 도메인 공개 후
  검색 노출이 필요하면 이 줄을 지워야 합니다. (내용 결정 사항이라 임의로 바꾸지 않았습니다.)
- `backend/`(Spring Boot)는 GitHub Pages에 올릴 수 없습니다. 별도 서버(예: 클라우드 VM, 사내 서버)에서
  실행해야 하며, Pages 배포는 정적 프론트엔드만 담당합니다.
- SPA 하위 경로(`/company` 등)로 바로 들어오면 `404.html` 폴백으로 화면은 정상 표시되지만
  HTTP 상태 코드는 404입니다(GitHub Pages의 구조적 한계).
