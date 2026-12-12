import type { Locale } from '@/i18n';

/**
 * Contact channels and inquiry scenarios.
 */
export const contacts = {
  email: 'denislavrov14@gmail.com',
  telegram: { handle: '@Denis_Lavrov', url: 'https://t.me/Denis_Lavrov' },
  github: { handle: 'DenisLAvrov14', url: 'https://github.com/DenisLAvrov14' },
  linkedin: { handle: 'in/denis-nesterov', url: 'https://www.linkedin.com/in/denis-nesterov-bb4662350/' },
} as const;

/**
 * Contact form delivery. Web3Forms forwards each submission to the email the
 * access key was created for — no server of our own. The key is public by design.
 * Empty key → the form shows a "not configured" message instead of sending.
 */
export const contactForm = {
  endpoint: 'https://api.web3forms.com/submit',
  accessKey: 'e9edb5ac-592b-4d2a-a104-72e0dc905d4c',
};

/** Public profiles — used in the hero, footer and `sameAs` structured data. */
export const profiles = [
  { id: 'github', label: 'GitHub', url: contacts.github.url },
  { id: 'linkedin', label: 'LinkedIn', url: contacts.linkedin.url },
  { id: 'telegram', label: 'Telegram', url: contacts.telegram.url },
] as const;

export interface InquiryScenario {
  id: string;
  title: string;
  description: string;
  subject: string;
  /** Prefilled email body: a short template the client can fill in. */
  body: string;
}

export const inquiries: Record<Locale, InquiryScenario[]> = {
  en: [
    {
      id: 'new-project',
      title: 'A new product',
      description: 'A web application, SaaS, MVP or store you want to build from scratch.',
      subject: 'New project',
      body: 'Hi Denis,\n\nWhat I want to build:\n\nTimeline:\n\nBudget range:\n\nLinks / references:\n',
    },
    {
      id: 'existing-product',
      title: 'An existing product',
      description: 'New features, fixes, refactoring or ongoing support for something already live.',
      subject: 'Existing product',
      body: 'Hi Denis,\n\nProduct / link:\n\nWhat needs to change:\n\nCurrent stack:\n\nTimeline:\n',
    },
    {
      id: 'agency',
      title: 'Agency partnership',
      description: 'Project work, subcontracting or a long-term technical partnership.',
      subject: 'Agency partnership',
      body: 'Hi Denis,\n\nAgency:\n\nType of work:\n\nProject or ongoing:\n',
    },
    {
      id: 'collaboration',
      title: 'Collaboration',
      description: 'A joint project, an idea or another way to work together.',
      subject: 'Collaboration',
      body: 'Hi Denis,\n\n',
    },
  ],
  ru: [
    {
      id: 'new-project',
      title: 'Новый продукт',
      description: 'Веб-приложение, SaaS, MVP или магазин, который нужно создать с нуля.',
      subject: 'Новый проект',
      body: 'Привет, Денис!\n\nЧто хочу создать:\n\nСроки:\n\nБюджет (диапазон):\n\nСсылки / референсы:\n',
    },
    {
      id: 'existing-product',
      title: 'Существующий продукт',
      description: 'Новая функциональность, исправления, рефакторинг или поддержка того, что уже работает.',
      subject: 'Доработка продукта',
      body: 'Привет, Денис!\n\nПродукт / ссылка:\n\nЧто нужно изменить:\n\nТекущий стек:\n\nСроки:\n',
    },
    {
      id: 'agency',
      title: 'Партнёрство с агентством',
      description: 'Проектная работа, субподряд или долгосрочное техническое партнёрство.',
      subject: 'Партнёрство с агентством',
      body: 'Привет, Денис!\n\nАгентство:\n\nТип работы:\n\nПроект или постоянное сотрудничество:\n',
    },
    {
      id: 'collaboration',
      title: 'Сотрудничество',
      description: 'Совместный проект, идея или другой формат работы.',
      subject: 'Сотрудничество',
      body: 'Привет, Денис!\n\n',
    },
  ],
};

export const mailto = (subject?: string, body?: string): string => {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString().replace(/\+/g, '%20');
  return `mailto:${contacts.email}${query ? `?${query}` : ''}`;
};
