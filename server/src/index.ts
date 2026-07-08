import { createServer } from 'node:http';
import { createSchema, createYoga } from 'graphql-yoga';
import { mentors } from './data.js';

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

  type Query {
    mentors(part: String): [MentorPart!]!
    mentor(mentorId: ID!): MentorDetail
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
  },
};

const yoga = createYoga({
  schema: createSchema({ typeDefs, resolvers }),
  graphqlEndpoint: '/graphql',
});

const server = createServer(yoga);
const port = Number(process.env.PORT ?? 4000);

server.listen(port, () => {
  console.log(`🚀 Mock GraphQL server ready at http://localhost:${port}/graphql`);
});
