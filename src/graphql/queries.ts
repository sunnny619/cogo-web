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

export const GET_POSSIBLE_DATES = gql`
  query GetPossibleDates($mentorId: ID!) {
    possibleDates(mentorId: $mentorId) {
      possibleDateId
      mentorId
      date
      startTime
      endTime
    }
  }
`;

export const GET_MY_APPLICATIONS = gql`
  query GetMyApplications {
    myApplications {
      applicationId
      mentorId
      mentorName
      possibleDateId
      date
      startTime
      endTime
      memo
      status
      createdAt
    }
  }
`;

export const CREATE_APPLICATION = gql`
  mutation CreateApplication($input: CreateApplicationInput!) {
    createApplication(input: $input) {
      applicationId
      mentorId
      mentorName
      possibleDateId
      date
      startTime
      endTime
      memo
      status
      createdAt
    }
  }
`;
