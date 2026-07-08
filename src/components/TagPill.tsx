import { CogoTextStyle } from '../styles/typography';

/** Ported from lib/common/widgets/components/tag.dart — black pill, white text. */
export function TagPill({ label }: { label: string }) {
  return (
    <span
      style={{
        ...CogoTextStyle.tag,
        display: 'inline-block',
        background: 'var(--cogo-main)',
        borderRadius: 20,
        padding: '4px 10px',
        lineHeight: 1.4,
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </span>
  );
}

/** Ported from lib/common/widgets/tag_list.dart — a row of TagPills with spacing between them. */
export function TagList({ tags }: { tags: string[] }) {
  const visible = tags.filter((t) => t && t !== 'NO_CLUB');
  if (visible.length === 0) return null;
  return (
    <div style={{ display: 'flex', gap: 4 }}>
      {visible.map((tag) => (
        <TagPill key={tag} label={tag} />
      ))}
    </div>
  );
}
