import { Link, useSearchParams } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { PageHeader } from '../components/PageHeader';
import { GET_MY_APPLICATIONS } from '../graphql/queries';
import { CogoTextStyle } from '../styles/typography';
import type { Application, ApplicationStatus } from '../types/mentor';

const STATUS_LABEL: Record<ApplicationStatus, string> = {
  PENDING: '매칭 대기',
  ACCEPTED: '응답 완료',
  REJECTED: '거절됨',
};

export function ApplicationsPage() {
  const [searchParams] = useSearchParams();
  const createdId = searchParams.get('created');
  const { data, loading, error } = useQuery<{ myApplications: Application[] }>(GET_MY_APPLICATIONS);
  const applications = data?.myApplications ?? [];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <PageHeader title="내 코고함" subtitle="GraphQL mutation 이후 cache와 query 결과를 확인하는 화면입니다." />

      <main style={{ flex: 1, padding: 16 }}>
        {createdId && (
          <div
            style={{
              background: 'var(--cogo-gray-01)',
              borderRadius: 12,
              padding: 14,
              marginBottom: 16,
            }}
          >
            <p style={{ ...CogoTextStyle.body16, margin: 0 }}>코고 신청이 완료됐어요.</p>
            <p style={{ ...CogoTextStyle.body12, color: 'var(--cogo-gray-03)', margin: '6px 0 0' }}>
              신청 내역은 Apollo cache에 즉시 반영됩니다.
            </p>
          </div>
        )}

        {loading && <Status text="신청 내역을 불러오는 중..." />}
        {error && <Status text="신청 내역을 불러오지 못했어요." />}
        {!loading && !error && applications.length === 0 && (
          <div style={{ textAlign: 'center', paddingTop: 80 }}>
            <img src="/images/empty.png" alt="" height={120} />
            <p style={{ ...CogoTextStyle.body14, color: 'var(--cogo-gray-03)', marginTop: 16 }}>
              아직 신청한 코고가 없어요.
            </p>
            <Link
              to="/"
              style={{
                ...CogoTextStyle.body14,
                display: 'inline-block',
                marginTop: 16,
                textDecoration: 'underline',
              }}
            >
              멘토 찾으러 가기
            </Link>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {applications.map((application) => (
            <article
              key={application.applicationId}
              style={{
                border: application.applicationId === createdId ? '1px solid var(--cogo-main)' : '1px solid var(--cogo-gray-02)',
                borderRadius: 12,
                padding: 14,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                <h2 style={{ ...CogoTextStyle.body16, margin: 0 }}>{application.mentorName} 멘토님</h2>
                <span
                  style={{
                    ...CogoTextStyle.body12,
                    color: 'var(--cogo-white50)',
                    background: 'var(--cogo-main)',
                    borderRadius: 999,
                    padding: '5px 8px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {STATUS_LABEL[application.status]}
                </span>
              </div>
              <p style={{ ...CogoTextStyle.body12, color: 'var(--cogo-gray-03)', margin: '8px 0 0' }}>
                {formatDate(application.date)} {application.startTime} - {application.endTime}
              </p>
              <p
                style={{
                  ...CogoTextStyle.body14,
                  background: 'var(--cogo-gray-01)',
                  borderRadius: 12,
                  padding: 12,
                  margin: '12px 0 0',
                  whiteSpace: 'pre-wrap',
                }}
              >
                {application.memo}
              </p>
            </article>
          ))}
        </div>
      </main>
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
