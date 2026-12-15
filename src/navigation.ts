/**
 * Single source of truth for the site's structure.
 *
 * Adding a note:
 *   1. Create `src/app/<track>/<slug>/page.mdx` (or run `npm run new-note`).
 *   2. Add `{ title, href }` to a group of that track below.
 *
 * The sidebar only shows the groups of the track you are currently in,
 * and Previous / Next links at the bottom of each page follow this order.
 */

export interface NavLink {
  title: string
  href: string
}

export interface NavGroup {
  title: string
  links: Array<NavLink>
}

export interface Track {
  id: 'backend' | 'java' | 'node' | 'system-design'
  title: string
  shortTitle: string
  href: string
  description: string
  groups: Array<NavGroup>
}

export const tracks: Array<Track> = [
  {
    id: 'backend',
    title: 'Backend from First Principles',
    shortTitle: 'Backend',
    href: '/backend',
    description:
      'Language-agnostic backend fundamentals: HTTP, routing, auth, APIs, databases, caching, security and scaling.',
    groups: [
      {
        title: 'Getting Started',
        links: [
          { title: 'Overview', href: '/backend' },
          { title: 'Roadmap', href: '/backend/roadmap' },
          { title: 'What is a Backend?', href: '/backend/what-is-a-backend' },
        ],
      },
      {
        title: 'Foundations',
        links: [
          { title: 'HTTP', href: '/backend/http' },
          { title: 'Routing', href: '/backend/routing' },
          {
            title: 'Serialization & Deserialization',
            href: '/backend/serialization',
          },
        ],
      },
      {
        title: 'Building APIs',
        links: [
          {
            title: 'Authentication & Authorization',
            href: '/backend/authentication-authorization',
          },
          {
            title: 'Validation & Transformation',
            href: '/backend/validation-transformation',
          },
          {
            title: 'Controllers, Services & Middleware',
            href: '/backend/controllers-services-repositories',
          },
          { title: 'REST API Design', href: '/backend/rest-api-design' },
        ],
      },
      {
        title: 'Data & Performance',
        links: [
          { title: 'Databases with Postgres', href: '/backend/postgres' },
          { title: 'Caching', href: '/backend/caching' },
          {
            title: 'Task Queues & Background Jobs',
            href: '/backend/task-queues',
          },
          {
            title: 'Full-Text Search (Elasticsearch)',
            href: '/backend/elasticsearch',
          },
        ],
      },
      {
        title: 'Production',
        links: [
          {
            title: 'Error Handling & Fault Tolerance',
            href: '/backend/error-handling',
          },
          {
            title: 'Configuration Management',
            href: '/backend/configuration-management',
          },
          {
            title: 'Logging, Monitoring & Observability',
            href: '/backend/logging-monitoring-observability',
          },
          { title: 'Graceful Shutdown', href: '/backend/graceful-shutdown' },
          { title: 'Backend Security', href: '/backend/security' },
        ],
      },
      {
        title: 'Scaling',
        links: [
          {
            title: 'Scaling & Performance, Part 1',
            href: '/backend/scaling-performance-part-1',
          },
          {
            title: 'Scaling & Performance, Part 2',
            href: '/backend/scaling-performance-part-2',
          },
          {
            title: 'Concurrency & Parallelism',
            href: '/backend/concurrency-parallelism',
          },
        ],
      },
    ],
  },
  {
    id: 'java',
    title: 'Java & Spring Boot',
    shortTitle: 'Java',
    href: '/java',
    description:
      'Core Java, collections, concurrency, JVM internals, Spring Boot, JPA and interview prep.',
    groups: [
      {
        title: 'Getting Started',
        links: [{ title: 'Overview', href: '/java' }],
      },
      {
        title: 'Core Java',
        links: [{ title: 'OOP Fundamentals', href: '/java/oop' }],
      },
    ],
  },
  {
    id: 'node',
    title: 'Node.js & Express',
    shortTitle: 'Node',
    href: '/node',
    description:
      'The event loop, async patterns, streams, Express middleware, REST APIs and production Node.',
    groups: [
      {
        title: 'Getting Started',
        links: [{ title: 'Overview', href: '/node' }],
      },
      {
        title: 'Node.js Core',
        links: [{ title: 'The Event Loop', href: '/node/event-loop' }],
      },
    ],
  },
  {
    id: 'system-design',
    title: 'System Design',
    shortTitle: 'System Design',
    href: '/system-design',
    description:
      'Scalability, caching, load balancing, databases, messaging and HLD case studies.',
    groups: [
      {
        title: 'Getting Started',
        links: [{ title: 'Overview', href: '/system-design' }],
      },
      {
        title: 'Fundamentals',
        links: [
          { title: 'Load Balancing', href: '/system-design/load-balancing' },
        ],
      },
    ],
  },
]

/** Sidebar shown on pages that are not inside a track (home, guides). */
export const homeNavigation: Array<NavGroup> = [
  {
    title: 'Getting Started',
    links: [
      { title: 'Introduction', href: '/' },
      { title: 'Writing Notes', href: '/writing-notes' },
    ],
  },
  {
    title: 'Tracks',
    links: tracks.map((track) => ({ title: track.title, href: track.href })),
  },
]

export function getTrack(pathname: string): Track | undefined {
  return tracks.find(
    (track) =>
      pathname === track.href || pathname.startsWith(`${track.href}/`),
  )
}

/** The sidebar groups for the given page. */
export function getNavigation(pathname: string): Array<NavGroup> {
  return getTrack(pathname)?.groups ?? homeNavigation
}

/** Every group across the whole site, used for search result breadcrumbs. */
export const allGroups: Array<NavGroup & { track?: Track }> = [
  ...homeNavigation,
  ...tracks.flatMap((track) =>
    track.groups.map((group) => ({ ...group, track })),
  ),
]
