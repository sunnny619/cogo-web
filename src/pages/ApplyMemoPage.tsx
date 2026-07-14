import { useMemo, useState } from 'react';
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { useMutation, useQuery } from '@apollo/client';
import { PageHeader } from '../components/PageHeader';
import { PrimaryButton } from '../components/PrimaryButton';
import { CREATE_APPLICATION, GET_MENTOR_DETAIL, GET_MY_APPLICATIONS, GET_POSSIBLE_DATES } from '../graphql/queries';
import { CogoTextStyle } from '../styles/typography';
import type { Application, MentorDetail, PossibleDate } from '../types/mentor';

const MAX_MEMO_LENGTH = 200;

export function ApplyMemoPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const mentorId = searchParams.get('mentorId');
  const possibleDateId = searchParams.get('possibleDateId');
  const [memo, setMemo] = useState('');

  const { data: mentorData } = useQuery<{ mentor: MentorDetail }>(GET_MENTOR_DETAIL, {
    variables: { mentorId },
    skip: !mentorId,
  });
  const { data: possibleDateData } = useQuery<{ possibleDates: PossibleDate[] }>(GET_POSSIBLE_DATES, {
    variables: { mentorId },
    skip: !mentorId,
  });

  const selectedSlot = useMemo(
    () => possibleDateData?.possibleDates.find((slot) => slot.possibleDateId === possibleDateId),
    [possibleDateData?.possibleDates, possibleDateId],
  );

  const [createApplication, { loading, error }] = useMutation<
    { createApplication: Application },
    { input: { mentorId: string; possibleDateId: string; memo: string } }
  >(CREATE_APPLICATION, {
    update(cache, { data }) {
      if (!data?.createApplication) return;
      const existing = cache.readQuery<{ myApplications: Application[] }>({ query: GET_MY_APPLICATIONS });
      cache.writeQuery({
        query: GET_MY_APPLICATIONS,
        data: { myApplications: [data.createApplication, ...(existing?.myApplications ?? [])] },
      });
    },
    onCompleted(data) {
      navigate(`/applications?created=${data.createApplication.applicationId}`);
    },
  });

  if (!mentorId || !possibleDateId) {
    return <Navigate to="/" replace />;
  }

  const canSubmit = memo.trim().length > 0 && memo.length <= MAX_MEMO_LENGTH && !loading;

  const handleSubmit = () => {
    if (!canSubmit) return;
    createApplication({ variables: { input: { mentorId, possibleDateId, memo } } });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <PageHeader
        title="멘토님께 드릴 메모를 적어보세요"
        subtitle="신청 mutation으로 전달되는 내용을 작성합니다."
        backTo={`/mentors/${mentorId}/schedule`}
      />

      <main style={{ flex: 1, padding: 16 }}>
        <section
          style={{
            border: '1px solid var(--cogo-gray-02)',
            borderRadius: 12,
            padding: 14,
            marginBottom: 16,
          }}
        >
          <p style={{ ...CogoTextStyle.body16, margin: 0 }}>{mentorData?.mentor?.mentorName ?? '멘토'} 멘토님</p>
          <p style={{ ...CogoTextStyle.body12, color: 'var(--cogo-gray-03)', margin: '6px 0 0' }}>
            {selectedSlot ? `${formatDate(selectedSlot.date)} ${selectedSlot.startTime} - ${selectedSlot.endTime}` : '선택한 시간을 확인하고 있어요.'}
          </p>
        </section>

        <label style={{ ...CogoTextStyle.body14, display: 'block', marginBottom: 8 }} htmlFor="memo">
          메모
        </label>
        <textarea
          id="memo"
          value={memo}
          onChange={(event) => setMemo(event.target.value.slice(0, MAX_MEMO_LENGTH))}
          placeholder="멘토님께 궁금한 점이나 현재 고민을 적어주세요."
          rows={8}
          style={{
            ...CogoTextStyle.body14,
            width: '100%',
            resize: 'none',
            border: 'none',
            outline: 'none',
            borderRadius: 20,
            background: 'var(--cogo-gray-01)',
            padding: 16,
            lineHeight: 1.5,
          }}
        />
        <p style={{ ...CogoTextStyle.body12, color: 'var(--cogo-gray-03)', textAlign: 'right', margin: '8px 0 0' }}>
          {memo.length}/{MAX_MEMO_LENGTH}
        </p>
        {error && (
          <p style={{ ...CogoTextStyle.body12, color: 'var(--cogo-red)', marginTop: 16 }}>
            신청을 완료하지 못했어요. 다시 시도해주세요.
          </p>
        )}
      </main>

      <footer style={{ padding: 16, borderTop: '1px solid var(--cogo-gray-02)' }}>
        <PrimaryButton disabled={!canSubmit} onClick={handleSubmit}>
          {loading ? '신청 중...' : '코고 신청 완료하기'}
        </PrimaryButton>
      </footer>
    </div>
  );
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat('ko-KR', {
    month: 'long',
    day: 'numeric',
    weekday: 'short',
  }).format(new Date(`${date}T00:00:00`));
}
