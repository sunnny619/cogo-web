import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { GET_MENTOR_DETAIL } from '../graphql/queries';
import type { MentorDetail } from '../types/mentor';
import { CogoTextStyle } from '../styles/typography';
import { TagList } from '../components/TagPill';

/** Ported from lib/features/home/profile/profile_detail_screen.dart (ProfileDetailScreen). */
export function MentorDetailPage() {
  const { mentorId } = useParams<{ mentorId: string }>();
  const { data, loading, error } = useQuery<{ mentor: MentorDetail }>(GET_MENTOR_DETAIL, {
    variables: { mentorId },
    skip: !mentorId,
  });

  const mentor = data?.mentor;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          padding: '16px',
          borderBottom: `1px solid var(--cogo-gray-02)`,
        }}
      >
        <Link to="/" style={{ display: 'flex', width: 24 }}>
          <img src="/icons/chevron_left.svg" alt="뒤로가기" width={14} height={19} />
        </Link>
        <span style={{ ...CogoTextStyle.body20, flex: 1, textAlign: 'center', marginRight: 24 }}>
          {mentor ? `${mentor.mentorName} 멘토님` : ''}
        </span>
      </header>

      <main style={{ padding: 20 }}>
        {loading && <p style={CogoTextStyle.body14}>불러오는 중...</p>}
        {error && <p style={CogoTextStyle.body14}>멘토 정보를 불러오지 못했어요.</p>}
        {mentor && (
          <>
            <img
              src={mentor.imageUrl || '/images/default_img.png'}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = '/images/default_img.png';
              }}
              alt={mentor.mentorName}
              style={{
                width: '100%',
                height: 150,
                objectFit: 'cover',
                borderRadius: 20,
                display: 'block',
              }}
            />

            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 30 }}>
              <TagList tags={[mentor.part, mentor.club]} />
            </div>

            <p style={{ ...CogoTextStyle.body16, marginTop: 30, marginBottom: 8 }}>
              {mentor.introductionTitle}
            </p>
            <p style={CogoTextStyle.bodyL12}>{mentor.introductionDescription}</p>

            <Section heading="이런 분야에서 멘토링이 가능해요" body={mentor.introductionAnswer1} />
            <Section heading="이런 경험들을 해왔어요" body={mentor.introductionAnswer2} />

            <button
              style={{
                ...CogoTextStyle.body16,
                color: 'var(--cogo-white50)',
                background: 'var(--cogo-main)',
                border: 'none',
                borderRadius: 12,
                width: '100%',
                padding: '16px 0',
                marginTop: 30,
                cursor: 'pointer',
              }}
            >
              코고 신청하기
            </button>
          </>
        )}
      </main>
    </div>
  );
}

function Section({ heading, body }: { heading: string; body: string }) {
  return (
    <div style={{ marginTop: 30 }}>
      <p style={{ ...CogoTextStyle.body16, marginBottom: 8 }}>{heading}</p>
      <div
        style={{
          ...CogoTextStyle.body12,
          background: 'var(--cogo-gray-01)',
          borderRadius: 20,
          padding: 16,
          whiteSpace: 'pre-wrap',
        }}
      >
        {body}
      </div>
    </div>
  );
}
