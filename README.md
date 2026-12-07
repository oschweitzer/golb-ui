# Golb UI

User interface of the Golb blog application, written with [Next.js](https://nextjs.org/) (App Router) and React.
It works with the [golb-api](https://github.com/oschweitzer/golb-api), so don't forget to run the API locally first.

## Dependencies

- [Node.js](https://nodejs.org/en/) 22.12 or later
- [Next.js](https://nextjs.org/) 16 and [React](https://react.dev/) 19, in TypeScript
- [Apollo Client](https://www.apollographql.com/docs/react/) 4 and its [Next.js integration](https://github.com/apollographql/apollo-client-integrations), with [GraphQL](https://www.npmjs.com/package/graphql), for querying the API
- [Biome](https://biomejs.dev/) for linting and formatting, [Vitest](https://vitest.dev/) and Testing Library for the tests

## Install

```bash
npm install
cp .env.example .env.local   # optional, only to change the API URL
```

## Usage

Start [golb-api](https://github.com/oschweitzer/golb-api) (it listens on port 3000), then:

```bash
npm run dev
```

Open http://localhost:3001 if port 3000 is taken by the API (Next.js picks the next free port), or run `npm run dev -- -p 3001` to choose it.

## Configuration

| Variable                  | Description                                      | Default                         |
| ------------------------- | ------------------------------------------------ | ------------------------------- |
| `NEXT_PUBLIC_GRAPHQL_URL` | URL of the GraphQL endpoint, read by the browser | `http://localhost:3000/graphql` |

It is inlined at build time: set it before `npm run build`.

## Scripts

| Command             | Description                                 |
| ------------------- | ------------------------------------------- |
| `npm run dev`       | Start the development server                |
| `npm run build`     | Build for production                        |
| `npm start`         | Serve the production build                  |
| `npm test`          | Run the tests once (`test:watch` to watch)  |
| `npm run lint`      | Lint with Biome                             |
| `npm run format`    | Format with Biome (`format:check` to check) |
| `npm run typecheck` | Type-check with TypeScript                  |

## Notes

- The API does not verify the JSON Web Tokens it issues yet, so logging in only stores your email in memory (it is lost on reload) and posts articles in your name.
- Recent articles are sorted with the `createdAt` field of the API.
