import { gql } from '@apollo/client';

export const GET_MENTORS = gql`
  query GetMentors($part: String) {
    mentors(part: $part) {
      mentorId
      picture
      mentorName
      username
      title
      description
      tags
      part
    }
  }
`;

export const GET_MENTOR_DETAIL = gql`
  query GetMentorDetail($mentorId: ID!) {
    mentor(mentorId: $mentorId) {
      mentorId
      mentorName
      part
      club
      introductionTitle
      introductionDescription
      introductionAnswer1
      introductionAnswer2
      imageUrl
    }
  }
`;
