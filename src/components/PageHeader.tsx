import { Link } from 'react-router-dom';
import { CogoTextStyle } from '../styles/typography';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  backTo?: string;
}

export function PageHeader({ title, subtitle, backTo = '/' }: PageHeaderProps) {
  return (
    <header style={{ padding: '16px', borderBottom: '1px solid var(--cogo-gray-02)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Link to={backTo} style={{ display: 'flex', width: 24 }}>
          <img src="/icons/chevron_left.svg" alt="뒤로가기" width={14} height={19} />
        </Link>
        <div style={{ minWidth: 0 }}>
          <h1 style={{ ...CogoTextStyle.body20, margin: 0 }}>{title}</h1>
          {subtitle && (
            <p style={{ ...CogoTextStyle.body12, color: 'var(--cogo-gray-03)', margin: '6px 0 0' }}>
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </header>
  );
}
