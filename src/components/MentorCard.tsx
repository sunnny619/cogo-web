import { Link } from 'react-router-dom';
import type { MentorPart } from '../types/mentor';
import { CogoTextStyle } from '../styles/typography';
import { TagList } from './TagPill';

const FALLBACK_IMAGE =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="150"><rect width="100%" height="100%" fill="#EBEBF0"/></svg>`,
  );

/**
 * Ported from lib/common/widgets/profile_card.dart (ProfileCard).
 * Adapted to a full-width card for the web list instead of the fixed 150x300
 * size used in the Flutter ListView, since a fixed-width card reads as
 * broken in a wide browser viewport.
 */
export function MentorCard({ mentor }: { mentor: MentorPart }) {
  return (
    <Link
      to={`/mentors/${mentor.mentorId}`}
      style={{
        display: 'block',
        background: 'var(--cogo-white50)',
        borderRadius: 20,
        boxShadow: '10px 10px 10px rgba(128,128,128,0.1)',
        overflow: 'hidden',
      }}
    >
      <div style={{ position: 'relative' }}>
        <img
          src={mentor.picture || FALLBACK_IMAGE}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
          alt={mentor.mentorName}
          style={{
            width: '100%',
            height: 150,
            objectFit: 'cover',
            display: 'block',
          }}
        />
        <div style={{ position: 'absolute', top: 15, left: 15 }}>
          <TagList tags={mentor.tags} />
        </div>
      </div>
      <div style={{ padding: '12px 16px' }}>
        <p
          style={{
            ...CogoTextStyle.body20,
            margin: 0,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {mentor.mentorName} 멘토님
        </p>
        <p
          style={{
            ...CogoTextStyle.body14,
            margin: '6px 0 0',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {mentor.title}
        </p>
        <p
          style={{
            ...CogoTextStyle.body12,
            color: 'var(--cogo-gray-03)',
            margin: '6px 0 0',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {mentor.description}
        </p>
      </div>
    </Link>
  );
}
