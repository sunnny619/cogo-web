type Mentor = {
  mentorId: string;
  picture: string;
  mentorName: string;
  username: string;
  title: string;
  description: string;
  club: string;
  part: string;
  introductionTitle: string;
  introductionDescription: string;
  introductionAnswer1: string;
  introductionAnswer2: string;
  imageUrl: string;
};

type PossibleDate = {
  possibleDateId: string;
  mentorId: string;
  date: string;
  startTime: string;
  endTime: string;
};

type ApplicationStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED';

type Application = {
  applicationId: string;
  mentorId: string;
  mentorName: string;
  possibleDateId: string;
  date: string;
  startTime: string;
  endTime: string;
  memo: string;
  status: ApplicationStatus;
  createdAt: string;
};

const mentors: Mentor[] = [
  {
    mentorId: '1',
    picture: 'https://picsum.photos/seed/cogo-fe/600/400',
    imageUrl: 'https://picsum.photos/seed/cogo-fe/600/400',
    mentorName: '김하은',
    username: 'haeun_kim',
    part: 'FE',
    club: 'GDG',
    title: '프론트엔드 3년차, React·TypeScript 전문',
    description: '실무 코드 리뷰와 이력서 첨삭 위주로 도와드려요.',
    introductionTitle: '안녕하세요, 프론트엔드 개발자 김하은입니다',
    introductionDescription: '사이드 프로젝트부터 실무까지, 편하게 물어보세요!',
    introductionAnswer1: 'React, TypeScript, 상태관리(Redux/Zustand), 웹 성능 최적화',
    introductionAnswer2: '스타트업 프론트엔드 3년, 사내 디자인 시스템 구축 리드 경험',
  },
  {
    mentorId: '2',
    picture: 'https://picsum.photos/seed/cogo-be/600/400',
    imageUrl: 'https://picsum.photos/seed/cogo-be/600/400',
    mentorName: '이도현',
    username: 'dohyun_lee',
    part: 'BE',
    club: 'NO_CLUB',
    title: '백엔드 개발자, Spring·AWS',
    description: '서버 설계와 인프라 관련 고민 함께 나눠요.',
    introductionTitle: '백엔드 개발자 이도현입니다',
    introductionDescription: 'API 설계부터 배포까지 폭넓게 이야기 나눌 수 있어요.',
    introductionAnswer1: 'Spring Boot, JPA, AWS, 대규모 트래픽 처리',
    introductionAnswer2: '커머스 플랫폼 백엔드 4년, 결제 시스템 개발',
  },
  {
    mentorId: '3',
    picture: 'https://picsum.photos/seed/cogo-pm/600/400',
    imageUrl: 'https://picsum.photos/seed/cogo-pm/600/400',
    mentorName: '박서연',
    username: 'seoyeon_park',
    part: 'PM',
    club: '창업동아리',
    title: 'PM 2년차, 0→1 프로덕트 경험',
    description: '기획서 작성법, 데이터 기반 의사결정 팁 공유해요.',
    introductionTitle: 'PM 박서연입니다',
    introductionDescription: '아이디어를 프로덕트로 만드는 과정을 함께 고민해요.',
    introductionAnswer1: '프로덕트 기획, 유저 리서치, 지표 설계',
    introductionAnswer2: '초기 스타트업 PM으로 앱 런칭부터 그로스까지 경험',
  },
  {
    mentorId: '4',
    picture: 'https://picsum.photos/seed/cogo-design/600/400',
    imageUrl: 'https://picsum.photos/seed/cogo-design/600/400',
    mentorName: '최지우',
    username: 'jiwoo_choi',
    part: 'DESIGN',
    club: 'GDG',
    title: '프로덕트 디자이너, UX 리서치',
    description: '포트폴리오 피드백과 디자인 시스템 이야기해요.',
    introductionTitle: '프로덕트 디자이너 최지우입니다',
    introductionDescription: '사용자 중심 디자인에 관심이 많아요.',
    introductionAnswer1: 'Figma, 디자인 시스템, UX 리서치, 프로토타이핑',
    introductionAnswer2: '스타트업 디자이너 3년, 앱 리디자인 프로젝트 리드',
  },
  {
    mentorId: '5',
    picture: 'https://picsum.photos/seed/cogo-mobile/600/400',
    imageUrl: 'https://picsum.photos/seed/cogo-mobile/600/400',
    mentorName: '정민수',
    username: 'minsu_jung',
    part: 'MOBILE',
    club: 'NO_CLUB',
    title: 'Flutter 앱 개발자',
    description: '앱 아키텍처, 상태관리 설계 관련해서 얘기 나눠요.',
    introductionTitle: 'Flutter 개발자 정민수입니다',
    introductionDescription: '크로스플랫폼 앱 개발 경험을 나누고 싶어요.',
    introductionAnswer1: 'Flutter, Dart, MVVM 아키텍처, 상태관리(Provider/Riverpod)',
    introductionAnswer2: '커피챗 매칭 앱 개발 및 운영 1년',
  },
];

const possibleDates: PossibleDate[] = [
  { possibleDateId: '101', mentorId: '1', date: '2026-07-15', startTime: '10:00', endTime: '10:30' },
  { possibleDateId: '102', mentorId: '1', date: '2026-07-15', startTime: '14:00', endTime: '14:30' },
  { possibleDateId: '103', mentorId: '1', date: '2026-07-16', startTime: '19:00', endTime: '19:30' },
  { possibleDateId: '201', mentorId: '2', date: '2026-07-15', startTime: '11:00', endTime: '11:30' },
  { possibleDateId: '202', mentorId: '2', date: '2026-07-17', startTime: '20:00', endTime: '20:30' },
  { possibleDateId: '301', mentorId: '3', date: '2026-07-16', startTime: '13:00', endTime: '13:30' },
  { possibleDateId: '401', mentorId: '4', date: '2026-07-18', startTime: '15:00', endTime: '15:30' },
  { possibleDateId: '501', mentorId: '5', date: '2026-07-19', startTime: '16:00', endTime: '16:30' },
];

const applications: Application[] = [];

function toApplicationPayload(application: Application) {
  const mentor = mentors.find((item) => item.mentorId === application.mentorId);
  const slot = possibleDates.find((item) => item.possibleDateId === application.possibleDateId);

  if (!mentor || !slot) {
    throw new Error('Invalid application state');
  }

  return { ...application, mentorName: mentor.mentorName, date: slot.date, startTime: slot.startTime, endTime: slot.endTime };
}

export default async function handler(req: any, res: any) {
  res.setHeader('cache-control', 'no-store');
  res.setHeader('content-type', 'application/json; charset=utf-8');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ errors: [{ message: 'Method not allowed' }] });
    return;
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body ?? {};
  const query = body.query ?? '';
  const variables = body.variables ?? {};

  try {
    if (query.includes('createApplication')) {
      const input = variables.input as { mentorId?: string; possibleDateId?: string; memo?: string } | undefined;
      const mentorId = input?.mentorId;
      const possibleDateId = input?.possibleDateId;
      const memo = input?.memo?.trim() ?? '';

      if (!mentorId || !possibleDateId || !memo) {
        res.status(400).json({ errors: [{ message: 'Invalid application input' }] });
        return;
      }

      const mentor = mentors.find((item) => item.mentorId === mentorId);
      const slot = possibleDates.find((item) => item.possibleDateId === possibleDateId);
      if (!mentor || !slot || slot.mentorId !== mentorId) {
        res.status(400).json({ errors: [{ message: 'Invalid application target' }] });
        return;
      }

      const application: Application = {
        applicationId: String(applications.length + 1),
        mentorId,
        possibleDateId,
        memo,
        status: 'PENDING',
        createdAt: new Date().toISOString(),
      };

      applications.unshift(application);
      res.status(200).json({ data: { createApplication: toApplicationPayload(application) } });
      return;
    }

    if (query.includes('myApplications')) {
      res.status(200).json({ data: { myApplications: applications.map(toApplicationPayload) } });
      return;
    }

    if (query.includes('possibleDates')) {
      const mentorId = String(variables.mentorId ?? '');
      res.status(200).json({
        data: {
          possibleDates: possibleDates.filter((item) => item.mentorId === mentorId),
        },
      });
      return;
    }

    if (query.includes('mentor(')) {
      const mentorId = String(variables.mentorId ?? '');
      res.status(200).json({
        data: {
          mentor: mentors.find((item) => item.mentorId === mentorId) ?? null,
        },
      });
      return;
    }

    if (query.includes('mentors')) {
      const part = variables.part ? String(variables.part) : '';
      const filtered = part ? mentors.filter((item) => item.part === part) : mentors;
      res.status(200).json({
        data: {
          mentors: filtered.map(({ introductionTitle, introductionDescription, introductionAnswer1, introductionAnswer2, imageUrl, ...mentor }) => ({
            ...mentor,
            tags: [mentor.club, mentor.part].filter((tag) => tag && tag !== 'NO_CLUB'),
          })),
        },
      });
      return;
    }

    res.status(400).json({ errors: [{ message: 'Unsupported query' }] });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    res.status(500).json({ errors: [{ message }] });
  }
}
