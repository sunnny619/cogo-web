import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { GET_MENTORS } from '../graphql/queries';
import type { MentorPart } from '../types/mentor';
import { MentorCard } from '../components/MentorCard';
import { CogoTextStyle } from '../styles/typography';

/** Ported from lib/common/enums/interest.dart. */
const INTERESTS = ['FE', 'BE', 'PM', 'DESIGN', 'MOBILE'] as const;
const ALL = '전체';
const TABS = [ALL, ...INTERESTS];

/** Ported from lib/features/home/home_screen.dart (HomeScreen) + home_view_model.dart. */
export function MentorListPage() {
  const [activeTab, setActiveTab] = useState<string>(ALL);
  const { data, loading, error } = useQuery<{ mentors: MentorPart[] }>(GET_MENTORS);

  const allMentors = data?.mentors ?? [];
  const mentors = activeTab === ALL ? allMentors : allMentors.filter((m) => m.part === activeTab);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <header
        style={{
          position: 'sticky',
          top: 0,
          background: '#fff',
          zIndex: 1,
          borderBottom: `1px solid var(--cogo-gray-02)`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 16px 0' }}>
          <img src="/images/cogo_logo.svg" alt="COGO" height={18} />
          <Link to="/applications" style={{ ...CogoTextStyle.body12, textDecoration: 'underline' }}>
            내 코고함
          </Link>
        </div>
        <nav style={{ display: 'flex', padding: '12px 8px 0' }}>
          {TABS.map((tab) => {
            const active = tab === activeTab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  ...CogoTextStyle.bodySB14,
                  flex: 1,
                  border: 'none',
                  background: 'none',
                  cursor: 'pointer',
                  padding: '0 4px 12px',
                  color: active ? 'var(--cogo-gray-05)' : 'var(--cogo-gray-03)',
                  position: 'relative',
                }}
              >
                {tab}
                {active && (
                  <span
                    style={{
                      position: 'absolute',
                      bottom: 4,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      width: 5,
                      height: 5,
                      borderRadius: '50%',
                      background: 'var(--cogo-gray-05)',
                    }}
                  />
                )}
              </button>
            );
          })}
        </nav>
      </header>

      <main style={{ flex: 1, padding: '8px 16px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {loading && <StatusMessage text="불러오는 중..." />}
        {error && <StatusMessage text="멘토 목록을 불러오지 못했어요." />}
        {!loading && !error && mentors.length === 0 && <EmptyState />}
        {mentors.map((mentor) => (
          <MentorCard key={mentor.mentorId} mentor={mentor} />
        ))}
      </main>
    </div>
  );
}

function StatusMessage({ text }: { text: string }) {
  return (
    <div style={{ width: '100%', padding: '60px 0', textAlign: 'center', ...CogoTextStyle.body14, color: 'var(--cogo-gray-03)' }}>
      {text}
    </div>
  );
}

/** Ported from the empty branch of _buildProfileCardList in home_screen.dart. */
function EmptyState() {
  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '60px 0',
      }}
    >
      <img src="/images/empty.png" alt="" height={150} />
      <p style={{ ...CogoTextStyle.body14, color: 'var(--cogo-gray-03)', marginTop: 20 }}>
        등록된 코고 멘토가 없어요
      </p>
    </div>
  );
}
