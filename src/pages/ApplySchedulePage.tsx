import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { PageHeader } from '../components/PageHeader';
import { PrimaryButton } from '../components/PrimaryButton';
import { GET_MENTOR_DETAIL, GET_POSSIBLE_DATES } from '../graphql/queries';
import { CogoTextStyle } from '../styles/typography';
import type { MentorDetail, PossibleDate } from '../types/mentor';

export function ApplySchedulePage() {
  const { mentorId } = useParams<{ mentorId: string }>();
  const navigate = useNavigate();
  const [selectedPossibleDateId, setSelectedPossibleDateId] = useState<string>('');

  const { data: mentorData } = useQuery<{ mentor: MentorDetail }>(GET_MENTOR_DETAIL, {
    variables: { mentorId },
    skip: !mentorId,
  });
  const { data, loading, error } = useQuery<{ possibleDates: PossibleDate[] }>(GET_POSSIBLE_DATES, {
    variables: { mentorId },
    skip: !mentorId,
  });

  const groupedDates = useMemo(() => {
    const groups = new Map<string, PossibleDate[]>();
    for (const possibleDate of data?.possibleDates ?? []) {
      groups.set(possibleDate.date, [...(groups.get(possibleDate.date) ?? []), possibleDate]);
    }
    return [...groups.entries()];
  }, [data?.possibleDates]);

  const handleNext = () => {
    if (!mentorId || !selectedPossibleDateId) return;
    navigate(`/apply/memo?mentorId=${mentorId}&possibleDateId=${selectedPossibleDateId}`);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <PageHeader
        title="멘토님과 시간을 맞춰보세요"
        subtitle={mentorData?.mentor ? `${mentorData.mentor.mentorName} 멘토님과 COGO를 진행할 시간을 선택해주세요.` : undefined}
        backTo={mentorId ? `/mentors/${mentorId}` : '/'}
      />

      <main style={{ flex: 1, padding: 16 }}>
        {loading && <Status text="가능한 시간을 불러오는 중..." />}
        {error && <Status text="가능한 시간을 불러오지 못했어요." />}
        {!loading && !error && groupedDates.length === 0 && <Status text="현재 신청 가능한 시간이 없어요." />}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {groupedDates.map(([date, slots]) => (
            <section key={date}>
              <h2 style={{ ...CogoTextStyle.body16, margin: '0 0 10px' }}>{formatDate(date)}</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {slots.map((slot) => {
                  const selected = slot.possibleDateId === selectedPossibleDateId;
                  return (
                    <button
                      key={slot.possibleDateId}
                      onClick={() => setSelectedPossibleDateId(slot.possibleDateId)}
                      style={{
                        ...CogoTextStyle.body14,
                        border: `1px solid ${selected ? 'var(--cogo-main)' : 'var(--cogo-gray-02)'}`,
                        borderRadius: 12,
                        background: selected ? 'var(--cogo-main)' : 'var(--cogo-white50)',
                        color: selected ? 'var(--cogo-white50)' : 'var(--cogo-gray-05)',
                        padding: '14px 8px',
                        cursor: 'pointer',
                      }}
                    >
                      {slot.startTime} - {slot.endTime}
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </main>

      <footer style={{ padding: 16, borderTop: '1px solid var(--cogo-gray-02)' }}>
        <PrimaryButton disabled={!selectedPossibleDateId} onClick={handleNext}>
          다음
        </PrimaryButton>
        <Link
          to="/applications"
          style={{
            ...CogoTextStyle.body12,
            color: 'var(--cogo-gray-03)',
            display: 'block',
            textAlign: 'center',
            marginTop: 12,
            textDecoration: 'underline',
          }}
        >
          내 코고함 보기
        </Link>
      </footer>
    </div>
  );
}

function Status({ text }: { text: string }) {
  return <p style={{ ...CogoTextStyle.body14, color: 'var(--cogo-gray-03)', textAlign: 'center', marginTop: 80 }}>{text}</p>;
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat('ko-KR', {
    month: 'long',
    day: 'numeric',
    weekday: 'short',
  }).format(new Date(`${date}T00:00:00`));
}
