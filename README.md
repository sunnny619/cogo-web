# cogo-web

COGO(Flutter) 앱의 "멘토 목록 → 멘토 상세" 화면을 React + TypeScript + Apollo(GraphQL)로 다시 만든 프로젝트입니다.

원본 Flutter 화면(`lib/features/home/home_screen.dart`, `lib/common/widgets/profile_card.dart`,
`lib/features/home/profile/profile_detail_screen.dart`)의 레이아웃·데이터 구조·화면 흐름을 그대로 가져오고,
UI는 React 컴포넌트로 새로 그렸습니다. 데이터는 실제 백엔드 대신 `server/`의 mock GraphQL 서버(GraphQL Yoga)에서 받아옵니다.

## 구조

```
cogo-web/
  src/
    components/   MentorCard, TagPill (ProfileCard, TagList 포팅)
    pages/        MentorListPage, MentorDetailPage (HomeScreen, ProfileDetailScreen 포팅)
    styles/       CogoColor, CogoTextStyle 포팅 (tokens.css, typography.ts)
    graphql/      Apollo 쿼리 정의
    apollo/       Apollo Client 설정
    types/        MentorPart, MentorDetail (엔티티 포팅)
  server/         mock GraphQL 서버 (GraphQL Yoga) — mentors/mentor 쿼리, mock 멘토 5명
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
| `MentorPartEntity` | `types/mentor.ts` → `MentorPart` |
| `MentorDetailEntity` | `types/mentor.ts` → `MentorDetail` |
| `CogoColor` | `styles/tokens.css` (CSS 변수) |
| `CogoTextStyle` | `styles/typography.ts` |
| `GET api/v2/mentors/list` | GraphQL `mentors(part)` |
| `GET api/v2/mentors/{id}` | GraphQL `mentor(mentorId)` |

`ProfileCard`는 Flutter에서 고정 크기(150×300)로 렌더링되지만, 넓은 브라우저 뷰포트에서는
그대로 두면 카드가 부자연스럽게 작아 보여서 웹에서는 전체 너비 카드로 조정했습니다.
