import { createServer } from 'node:http';
import { createSchema, createYoga } from 'graphql-yoga';
import { applications, mentors, possibleDates } from './data.js';

/**
 * Mock GraphQL server standing in for the COGO REST API
 * (GET /api/v2/mentors/list, GET /api/v2/mentors/{id}).
 */
const typeDefs = /* GraphQL */ `
  type MentorPart {
    mentorId: ID!
    picture: String!
    mentorName: String!
    username: String!
    title: String!
    description: String!
    tags: [String!]!
    part: String!
  }

  type MentorDetail {
    mentorId: ID!
    mentorName: String!
    part: String!
    club: String!
    introductionTitle: String!
    introductionDescription: String!
    introductionAnswer1: String!
    introductionAnswer2: String!
    imageUrl: String!
  }

  type PossibleDate {
    possibleDateId: ID!
    mentorId: ID!
    date: String!
    startTime: String!
    endTime: String!
  }

  enum ApplicationStatus {
    PENDING
    ACCEPTED
    REJECTED
  }

  type Application {
    applicationId: ID!
    mentorId: ID!
    mentorName: String!
    possibleDateId: ID!
    date: String!
    startTime: String!
    endTime: String!
    memo: String!
    status: ApplicationStatus!
    createdAt: String!
  }

  input CreateApplicationInput {
    mentorId: ID!
    possibleDateId: ID!
    memo: String!
  }

  type Query {
    mentors(part: String): [MentorPart!]!
    mentor(mentorId: ID!): MentorDetail
    possibleDates(mentorId: ID!): [PossibleDate!]!
    myApplications: [Application!]!
  }

  type Mutation {
    createApplication(input: CreateApplicationInput!): Application!
  }
`;

const resolvers = {
  Query: {
    mentors: (_: unknown, args: { part?: string }) => {
      const filtered = args.part ? mentors.filter((m) => m.part === args.part) : mentors;
      return filtered.map((m) => ({
        ...m,
        tags: [m.club, m.part].filter((tag) => tag && tag !== 'NO_CLUB'),
      }));
    },
    mentor: (_: unknown, args: { mentorId: string }) =>
      mentors.find((m) => m.mentorId === args.mentorId) ?? null,
    possibleDates: (_: unknown, args: { mentorId: string }) =>
      possibleDates.filter((date) => date.mentorId === args.mentorId),
    myApplications: () => applications.map(toApplicationPayload),
  },
  Mutation: {
    createApplication: (
      _: unknown,
      args: { input: { mentorId: string; possibleDateId: string; memo: string } },
    ) => {
      const mentor = mentors.find((m) => m.mentorId === args.input.mentorId);
      const possibleDate = possibleDates.find((date) => date.possibleDateId === args.input.possibleDateId);

      if (!mentor || !possibleDate || possibleDate.mentorId !== mentor.mentorId) {
        throw new Error('신청 가능한 멘토링 시간을 찾을 수 없습니다.');
      }

      if (!args.input.memo.trim()) {
        throw new Error('멘토에게 전달할 메모를 입력해주세요.');
      }

      const application = {
        applicationId: String(applications.length + 1),
        mentorId: args.input.mentorId,
        possibleDateId: args.input.possibleDateId,
        memo: args.input.memo.trim(),
        status: 'PENDING' as const,
        createdAt: new Date().toISOString(),
      };

      applications.unshift(application);
      return toApplicationPayload(application);
    },
  },
};

function toApplicationPayload(application: (typeof applications)[number]) {
  const mentor = mentors.find((m) => m.mentorId === application.mentorId);
  const possibleDate = possibleDates.find((date) => date.possibleDateId === application.possibleDateId);

  if (!mentor || !possibleDate) {
    throw new Error('신청 데이터가 올바르지 않습니다.');
  }

  return {
    ...application,
    mentorName: mentor.mentorName,
    date: possibleDate.date,
    startTime: possibleDate.startTime,
    endTime: possibleDate.endTime,
  };
}

const yoga = createYoga({
  schema: createSchema({ typeDefs, resolvers }),
  graphqlEndpoint: '/graphql',
});

const server = createServer(yoga);
const port = Number(process.env.PORT ?? 4000);

server.listen(port, () => {
  console.log(`🚀 Mock GraphQL server ready at http://localhost:${port}/graphql`);
});
