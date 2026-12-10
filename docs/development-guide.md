# SOLEX 개발·실행 가이드

회사소개서와 제박용 RECTIFIER 사업계획서를 기반으로 한 SOLEX 회사 홈페이지입니다.
선택한 **A안(기술·신뢰형)을 기준으로 메인과 상세 6개 페이지**를 구현했습니다. 공식 주황색 로고는 회사소개서에서 추출한 원본을 사용합니다.

## 실행

필수 환경: Node.js 20.19+ 또는 22+, Java 17. Gradle Wrapper 포함.

```powershell
cd frontend
npm ci
npm run dev
```

- 메인 (로컬): http://localhost:3334/
- 메인 (내부망): http://localhost:3334/
- 회사소개: `/company`
- 제품·솔루션: `/solutions` (`?category=dc|pulse|scr|control`)
- 적용 산업: `/industries`
- 제박용 정류기: `/copper-foil`
- 기술·품질: `/technology`
- 유지보수: `/service`

프론트엔드만 실행해도 홈페이지의 모든 기능을 사용할 수 있습니다. 이전 시안은 `/concepts`, `/concept/b`, `/concept/c`에 기록으로 남겨 두었으며 공용 메뉴에는 표시하지 않습니다. 기존 `/concept/a` 주소는 메인으로 이동합니다.

```powershell
cd backend
.\gradlew.bat bootRun
```

백엔드: http://localhost:9091/api/health

## IntelliJ 실행 및 내부망 테스트

- 프론트엔드: `frontend/package.json`의 `dev` 스크립트를 실행합니다. 작업 디렉터리는 `frontend`입니다.
- 백엔드: `backend`를 Gradle 프로젝트로 불러오고 JDK 17로 `SolexApplication` 또는 Gradle `bootRun`을 실행합니다.
- 개발 중에는 프론트 `http://localhost:3334/` 또는 `http://localhost:3334/`로 접속합니다. `/api` 요청은 Vite가 로컬 백엔드 9091 포트로 전달합니다.
- 백엔드에서 빌드된 화면을 확인하려면 `frontend`에서 `npm run build` 후 `backend`의 `processResources`를 실행하고 백엔드를 시작합니다. 접속 주소는 `http://localhost:9091/` 또는 `http://localhost:9091/`입니다.
- 빌드 미리보기(`npm run preview`)는 4174 포트입니다.

Vite 개발·미리보기 서버와 Spring Boot는 `0.0.0.0`에 바인딩하도록 설정되어 로컬 및 내부망 IPv4 주소를 수신합니다. API는 동일 출처 프록시를 사용하므로 별도 CORS 변경 없이 접속할 수 있습니다. 백엔드 바인딩은 `SERVER_ADDRESS` 환경변수로 변경할 수 있습니다.

다른 기기에서 테스트할 때는 같은 내부망에 연결되어 있어야 합니다. 연결이 차단되면 Windows 방화벽의 해당 포트/프로그램 허용 상태를 확인하세요. 방화벽 설정은 자동 변경하지 않습니다.

## 구조

```text
solex-site/
├── frontend/                    Vue 3 + TypeScript + Vite
│   ├── public/images/           제공 PDF에서 추출한 제품 이미지
│   ├── public/previews/         구현 화면의 시안 비교용 캡처
│   └── src/
│       ├── components/          공통 레이아웃, 공식 로고, 메뉴·푸터, 파형 탭
│       ├── data/                회사·제품·산업, 내비게이션
│       ├── router/              7개 페이지 + 이전 시안 + 404
│       ├── views/               Home 및 상세 6개 페이지, 이전 시안
│       ├── style.css            기존 시안/A안 기반 스타일
│       └── public.css           선택된 A안의 공통·상세·반응형 스타일
├── backend/                     Spring Boot 3.3.5 / Java 17 / Gradle
│   └── src/main/java/com/solex/
│       ├── domain/site/         공개 상태 API
│       └── global/              응답 계약, SPA 라우트, 기본 응답 헤더
├── docs/                        자료 분석, 전체 페이지 기획, 이미지 출처, 검증 결과
└── tmp/                         PDF 분석·검증 임시 파일 (추적 제외)
```

## surem-teams와의 관계

- 유지: `frontend/backend` 분리, Vue 3, TypeScript, Vite, Vue Router, Pinia, TailwindCSS, Lucide, Java 17, Spring Boot 3.3.5, Gradle Wrapper, 공통 응답 `{ success, data, error }`, 정적 파일을 포함하는 단일 WAR.
- 의존성은 기준 프로젝트 lockfile에서 확인한 버전으로 고정했습니다.
- 제외: 로그인, JWT, RSA, 2차 인증, DB/MyBatis, 사내 시스템 연동, WebSocket, 푸시, PWA, 운영 환경 비밀 설정.
- 공통 회사 정보는 `src/data/company.ts`, 메뉴는 `src/data/site.ts`, 각 상세 내용은 해당 Vue 페이지에서 관리합니다. 현재 Pinia는 확장을 위한 등록만 있으며 서버 저장이나 브라우저 영구 저장은 사용하지 않습니다.
- 원본 `surem-teams` 파일은 변경하지 않습니다.

## 빌드와 배포

```powershell
cd frontend
npm run build
cd ../backend
.\gradlew.bat test bootWar
java -jar build/libs/solex.war
```

`backend/build/libs/solex.war`에 프론트엔드가 포함됩니다. 단독 실행 또는 Java 17 / Tomcat 10.1에서 배포할 수 있습니다. ROOT 배포는 `ROOT.war`로 배치합니다.

Tomcat `/solex/` 컨텍스트에 배포하려면 먼저 프론트 base를 맞춥니다.

```powershell
cd frontend
$env:VITE_BASE = '/solex/'
npm run build
Remove-Item Env:VITE_BASE
cd ../backend
.\gradlew.bat clean bootWar
```

직접 실행 시에도 서브경로가 필요하면 `java -jar build/libs/solex.war --server.servlet.context-path=/solex`를 사용합니다.

`processResources`가 현재 `frontend/dist`를 포함하므로 **프론트 빌드 → WAR 빌드** 순서가 필요합니다. 배포 전 `clean bootWar`를 권장합니다.

## 기본 정책

- 개인정보 입력·파일 업로드·문의 저장·계정 기능 없음. 문의 메뉴·버튼·페이지는 제외하고, 최신 사용자 제공 전화·팩스·모바일·이메일은 공통 푸터에만 표시합니다. 연락처는 `src/data/company.ts`의 `company.contacts`에서 관리합니다.
- API는 같은 출처에서 제공. 별도 광범위 CORS 허용 없음.
- MIME 추측 차단, 동일 출처 프레임, 기본 referrer 헤더 적용.
- 로컬 검토 단계이므로 `noindex, nofollow` 및 robots 차단을 유지합니다. 페이지별 제목·설명은 적용했으며, 정식 공개 시 실제 도메인·검색 노출을 설정해야 합니다.
- 폰트·이미지·아이콘에 외부 CDN 의존 없음. 로컬에 있는 한국어 시스템 글꼴을 사용합니다.
- 공개 페이지는 회사·제품·산업·기술·서비스 정보 중심으로 구성합니다.
- 영어판, CMS 및 문의 수집 폼은 현재 범위에 포함하지 않습니다.

## 문서

- [분석 및 전체 기획](website-plan.md)
- [콘텐츠·이미지 출처](content-sources.md)
- [검증 기록](verification.md)
