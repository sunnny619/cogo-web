# cogo-web

COGO(Flutter) 앱의 "멘토 탐색 → 멘토 상세 → 일정 선택 → 메모 작성 → 신청 완료 → 내 코고함" 핵심 경로를
React + TypeScript + Apollo(GraphQL)로 다시 만든 프로젝트입니다.

원본 Flutter 화면(`lib/features/home/home_screen.dart`, `lib/common/widgets/profile_card.dart`,
`lib/features/home/profile/profile_detail_screen.dart`, `lib/features/home/apply/*`, `lib/features/cogo/*`)의
제품 흐름과 데이터 구조를 가져오고, UI와 상태 전이는 React 컴포넌트로 새로 그렸습니다.

실제 COGO 서버는 REST API와 인증 토큰/JWT, CORS 정책에 묶여 있어 포트폴리오 검증용 웹 클라이언트에서 직접 연결하지 않았습니다.
대신 GraphQL 역량을 보여주기 위해 `server/`에 mock GraphQL 서버(GraphQL Yoga)를 두고,
React 앱은 이 GraphQL boundary만 바라보도록 구성했습니다.

## 구조

```
cogo-web/
  src/
    components/   MentorCard, TagPill (ProfileCard, TagList 포팅)
    pages/        MentorListPage, MentorDetailPage, ApplySchedulePage, ApplyMemoPage, ApplicationsPage
    styles/       CogoColor, CogoTextStyle 포팅 (tokens.css, typography.ts)
    graphql/      Apollo query/mutation 정의
    apollo/       Apollo Client 설정
    types/        MentorPart, MentorDetail, PossibleDate, Application 타입
  server/         mock GraphQL 서버 (GraphQL Yoga) — query/mutation, mock 멘토/일정/신청 데이터
```

## 실행 방법

두 개의 터미널이 필요합니다.

```bash
# 1) mock GraphQL 서버
cd server
npm install
npm run dev        # http://localhost:4000/graphql

# 2) React 앱 (새 터미널에서, cogo-web 루트)
npm install
cp .env.example .env   # 필요 시 VITE_GRAPHQL_URL 수정
npm run dev             # http://localhost:5173
```

## 매핑 노트 (Flutter → React)

| Flutter | React |
|---|---|
| `HomeScreen` + `TabBar` | `MentorListPage` |
| `ProfileCard` | `MentorCard` |
| `TagList` / `Tag` | `TagList` / `TagPill` |
| `ProfileDetailScreen` | `MentorDetailPage` |
| `ScheduleScreen` | `ApplySchedulePage` |
| `MemoScreen` / `MatchingScreen` | `ApplyMemoPage` + `createApplication` mutation |
| `CogoScreen` | `ApplicationsPage` |
| `MentorPartEntity` | `types/mentor.ts` → `MentorPart` |
| `MentorDetailEntity` | `types/mentor.ts` → `MentorDetail` |
| `CogoColor` | `styles/tokens.css` (CSS 변수) |
| `CogoTextStyle` | `styles/typography.ts` |
| `GET api/v2/mentors/list` | GraphQL `mentors(part)` |
| `GET api/v2/mentors/{id}` | GraphQL `mentor(mentorId)` |
| `GET api/v2/possible-dates` | GraphQL `possibleDates(mentorId)` |
| `POST api/v2/applications` | GraphQL `createApplication(input)` |
| `GET api/v2/applications/me` | GraphQL `myApplications` |

`ProfileCard`는 Flutter에서 고정 크기(150×300)로 렌더링되지만, 넓은 브라우저 뷰포트에서는
그대로 두면 카드가 부자연스럽게 작아 보여서 웹에서는 전체 너비 카드로 조정했습니다.

## 구현 의도

- 실제 운영 서버 연동 대신 GraphQL mock boundary를 직접 설계해 JWT/CORS/운영 데이터 의존성을 제거했습니다.
- 목록/상세 조회는 `query`, 신청 완료는 `mutation`, 신청 결과 확인은 `myApplications` query와 Apollo cache update로 검증합니다.
- 버튼 하나로 끝나는 포팅이 아니라, 사용자가 신청을 완료하고 상태를 확인하는 end-to-end 제품 흐름을 구현했습니다.
