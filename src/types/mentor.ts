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

export interface PossibleDate {
  possibleDateId: string;
  mentorId: string;
  date: string;
  startTime: string;
  endTime: string;
}

export type ApplicationStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED';

export interface Application {
  applicationId: string;
  mentorId: string;
  mentorName: string;
  possibleDateId: string;
  date: string;
  startTime: string;
  endTime: string;
  memo: string;
  status: ApplicationStatus;
  createdAt: string;
}
