/** Ported from lib/domain/entity/mentor_part_entity.dart — one card in the mentor list. */
export interface MentorPart {
  mentorId: string;
  picture: string;
  mentorName: string;
  username: string;
  title: string;
  description: string;
  tags: string[];
  part: string;
}

/** Ported from lib/domain/entity/mentor_detail_entity.dart — the mentor detail screen. */
export interface MentorDetail {
  mentorId: string;
  mentorName: string;
  part: string;
  club: string;
  introductionTitle: string;
  introductionDescription: string;
  introductionAnswer1: string;
  introductionAnswer2: string;
  imageUrl: string;
}
