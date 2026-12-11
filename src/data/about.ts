import type { Locale } from '@/i18n';

/**
 * About section. Based on the brief only — no invented years, client counts or metrics.
 * TODO: rewrite in Denis's own voice.
 */
interface About {
  statement: string;
  paragraphs: string[];
  focus: { title: string; text: string }[];
}

export const about: Record<Locale, About> = {
  en: {
    statement: 'I take digital products from the first idea to a production server — and keep them running after launch.',
    paragraphs: [
      'I work across the whole stack: interfaces, backend services, integrations and the infrastructure they run on. That means one person who understands how every part of your product fits together.',
      'I work on products from SaaS platforms to e-commerce and automation, and I stay with them after launch. That keeps me close to the questions every product owner faces: what to build next, what to cut and how to keep it stable.',
    ],
    focus: [
      { title: 'Frontend', text: 'Interfaces for web apps, dashboards and storefronts.' },
      { title: 'Backend', text: 'APIs, data processing, background jobs and integrations.' },
      { title: 'E-commerce', text: 'Shopify customization, new functionality and support.' },
      { title: 'Infrastructure', text: 'Servers, Docker, web servers and deployments.' },
      { title: 'Automation', text: 'Bots, API integrations and data processing.' },
      { title: 'Idea → production', text: 'Owning a product end to end, independently.' },
    ],
  },
  ru: {
    statement: 'Веду цифровые продукты от первой идеи до продакшн-сервера — и поддерживаю их после запуска.',
    paragraphs: [
      'Работаю со всем стеком: интерфейсы, серверная логика, интеграции и инфраструктура, на которой всё это работает. Вы получаете одного человека, который понимает, как устроена каждая часть продукта.',
      'Я работаю над продуктами от SaaS-платформ до e-commerce и автоматизации и остаюсь с ними после запуска. Это держит меня близко к вопросам, которые стоят перед любым владельцем продукта: что делать дальше, от чего отказаться и как сохранить стабильность.',
    ],
    focus: [
      { title: 'Frontend', text: 'Интерфейсы веб-приложений, дашбордов и магазинов.' },
      { title: 'Backend', text: 'API, обработка данных, фоновые задачи и интеграции.' },
      { title: 'E-commerce', text: 'Кастомизация Shopify, новая функциональность и поддержка.' },
      { title: 'Инфраструктура', text: 'Серверы, Docker, веб-серверы и деплой.' },
      { title: 'Автоматизация', text: 'Боты, API-интеграции и обработка данных.' },
      { title: 'Идея → продакшн', text: 'Самостоятельно веду продукт от начала до конца.' },
    ],
  },
};

import portraitImage from '@/assets/about/portrait.jpg';

/** Portrait for the About section; set to null to show the typographic placeholder. */
export const portrait: null | { src: ImageMetadata; alt: Record<Locale, string> } = {
  src: portraitImage,
  alt: {
    en: 'Denis Nesterov outdoors in the mountains above a green valley',
    ru: 'Денис Нестеров на фоне гор и зелёной долины',
  },
};
