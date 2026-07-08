import type { CSSProperties } from 'react';

/**
 * Ported from lib/common/widgets/atoms/texts/styles.dart (CogoTextStyle).
 * Pretendard is loaded as a single variable font, so weights map to
 * fontWeight instead of separate font-family names (Light 300 / Regular 400 /
 * Medium 500 / SemiBold 600 / Bold 700).
 * Only the styles actually used by the mentor list/detail screens are included.
 */
export const CogoTextStyle = {
  body12: {
    fontFamily: 'var(--font-medium)',
    fontWeight: 500,
    fontSize: 12,
    color: 'var(--cogo-gray-05)',
  },
  body14: {
    fontFamily: 'var(--font-medium)',
    fontWeight: 500,
    fontSize: 14,
    color: 'var(--cogo-gray-05)',
  },
  body16: {
    fontFamily: 'var(--font-medium)',
    fontWeight: 500,
    fontSize: 16,
    color: 'var(--cogo-gray-05)',
  },
  body20: {
    fontFamily: 'var(--font-bold)',
    fontWeight: 700,
    fontSize: 20,
    color: 'var(--cogo-gray-05)',
  },
  bodySB14: {
    fontFamily: 'var(--font-semibold)',
    fontWeight: 600,
    fontSize: 14,
    color: 'var(--cogo-gray-05)',
  },
  tag: {
    fontFamily: 'var(--font-medium)',
    fontWeight: 500,
    fontSize: 12,
    color: 'var(--cogo-sub1)',
  },
  bodyL12: {
    fontFamily: 'var(--font-light)',
    fontWeight: 300,
    fontSize: 12,
    color: 'var(--cogo-main)',
  },
} satisfies Record<string, CSSProperties>;
