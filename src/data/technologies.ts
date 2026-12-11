/**
 * Registry of technologies referenced by projects (`stack` in frontmatter).
 * Projects reference ids, so labels stay consistent; `group` sorts the case
 * page's stack into layers (frontend, backend, data…).
 */
export const stackGroups = ['frontend', 'backend', 'data', 'integrations', 'infra'] as const;
export type StackGroup = (typeof stackGroups)[number];

export const technologies = {
  // Frontend
  nextjs: { label: 'Next.js', group: 'frontend' },
  react: { label: 'React', group: 'frontend' },
  vite: { label: 'Vite', group: 'frontend' },
  tailwind: { label: 'Tailwind CSS', group: 'frontend' },
  'radix-ui': { label: 'Radix UI', group: 'frontend' },
  'lightweight-charts': { label: 'Lightweight Charts', group: 'frontend' },
  'tanstack-query': { label: 'TanStack Query', group: 'frontend' },
  'react-router': { label: 'React Router', group: 'frontend' },
  'dnd-kit': { label: 'dnd kit', group: 'frontend' },
  'framer-motion': { label: 'Framer Motion', group: 'frontend' },
  liquid: { label: 'Liquid', group: 'frontend' },
  javascript: { label: 'JavaScript', group: 'frontend' },
  css: { label: 'CSS', group: 'frontend' },
  // Backend
  typescript: { label: 'TypeScript', group: 'backend' },
  nodejs: { label: 'Node.js', group: 'backend' },
  fastify: { label: 'Fastify', group: 'backend' },
  zod: { label: 'Zod', group: 'backend' },
  websockets: { label: 'WebSockets', group: 'backend' },
  grammy: { label: 'grammY', group: 'backend' },
  bullmq: { label: 'BullMQ', group: 'backend' },
  'next-auth': { label: 'Auth.js', group: 'backend' },
  keycloak: { label: 'Keycloak', group: 'backend' },
  directus: { label: 'Directus', group: 'backend' },
  // Data
  postgresql: { label: 'PostgreSQL', group: 'data' },
  'drizzle-orm': { label: 'Drizzle ORM', group: 'data' },
  redis: { label: 'Redis', group: 'data' },
  minio: { label: 'MinIO (S3)', group: 'data' },
  meilisearch: { label: 'Meilisearch', group: 'data' },
  // Platforms & integrations
  shopify: { label: 'Shopify', group: 'integrations' },
  'shopify-dawn': { label: 'Dawn theme', group: 'integrations' },
  'binance-api': { label: 'Binance Futures API', group: 'integrations' },
  'bybit-api': { label: 'Bybit API', group: 'integrations' },
  'telegram-api': { label: 'Telegram Bot API', group: 'integrations' },
  'telegram-miniapps': { label: 'Telegram Mini Apps', group: 'integrations' },
  'google-calendar': { label: 'Google Calendar', group: 'integrations' },
  ical: { label: 'iCalendar', group: 'integrations' },
  // Infrastructure
  docker: { label: 'Docker', group: 'infra' },
  podman: { label: 'Podman', group: 'infra' },
  nginx: { label: 'Nginx', group: 'infra' },
  caddy: { label: 'Caddy', group: 'infra' },
  vitest: { label: 'Vitest', group: 'infra' },
} as const satisfies Record<string, { label: string; group: StackGroup }>;

export type TechnologyId = keyof typeof technologies;
export const technologyIds = Object.keys(technologies) as [TechnologyId, ...TechnologyId[]];

/** Stack ids split by layer, in the fixed group order, skipping empty layers. */
export const groupStack = (ids: readonly TechnologyId[]) =>
  stackGroups
    .map((group) => ({ group, items: ids.filter((id) => technologies[id].group === group).map((id) => technologies[id].label) }))
    .filter((g) => g.items.length > 0);
