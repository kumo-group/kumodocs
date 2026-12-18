'use client';
import { createGraphQLPage } from '@kumodocs/graphql/ui';

export const GraphQLPage = createGraphQLPage({
  playground: {
    url: '/api/graphql',
    // Next.js route handlers can't serve WebSockets, so subscriptions use GraphQL over SSE
    subscriptionUrl: '/api/graphql',
  },
});
