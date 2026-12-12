import type { Locale } from '@/i18n';

export interface Service {
  id: string;
  title: string;
  summary: string;
  /** Concrete examples of work — what a client would actually ask for. */
  examples: string[];
  /** Slug of a project shown as a real example, where there is one. */
  project?: string;
}

export const services: Record<Locale, Service[]> = {
  en: [
    {
      id: 'web-apps',
      project: 'cryptovigil',
      title: 'Web Applications & SaaS',
      summary:
        'From an MVP to a full product: web apps, client dashboards, analytics platforms and SaaS services built to be launched, not just demoed.',
      examples: ['MVPs and new products', 'Client portals and dashboards', 'Analytics and data-heavy interfaces', 'Subscription SaaS'],
    },
    {
      id: 'ecommerce',
      project: 'pinpinpin',
      title: 'E-commerce & Shopify',
      summary:
        'Shopify customization and new functionality for stores that have outgrown their theme — plus the integrations and automation behind them.',
      examples: ['Custom sections and storefront features', 'Catalog and collection logic', 'B2B functionality', 'Integrations and ongoing support'],
    },
    {
      id: 'automation',
      project: 'trading-automation',
      title: 'Automation & Integrations',
      summary:
        'Bots, API integrations and data pipelines that take repetitive work off your team and connect the tools you already use.',
      examples: ['API integrations', 'Telegram bots and notifications', 'Data processing pipelines', 'Business process automation'],
    },
    {
      id: 'existing-products',
      title: 'Existing Product Development',
      summary:
        'Picking up a live product: shipping new features, fixing what is broken, refactoring what slows the team down and keeping it running.',
      examples: ['New features', 'Bug fixing', 'Refactoring', 'Technical maintenance'],
    },
    {
      id: 'agencies',
      title: 'Agency Partnerships',
      summary:
        'An independent developer your agency can rely on — for a single project, as a subcontractor or as a long-term technical partner.',
      examples: ['Project-based development', 'White-label subcontracting', 'Long-term technical partnership'],
    },
  ],
  ru: [
    {
      id: 'web-apps',
      project: 'cryptovigil',
      title: 'Веб-приложения и SaaS',
      summary:
        'От MVP до полноценного продукта: веб-приложения, личные кабинеты, аналитические платформы и SaaS-сервисы, которые запускаются в работу, а не остаются демо.',
      examples: ['MVP и новые продукты', 'Личные кабинеты и дашборды', 'Аналитика и интерфейсы с большим объёмом данных', 'SaaS по подписке'],
    },
    {
      id: 'ecommerce',
      project: 'pinpinpin',
      title: 'E-commerce и Shopify',
      summary:
        'Кастомизация Shopify и новая функциональность для магазинов, которым уже тесно в стандартной теме, — плюс интеграции и автоматизация за ними.',
      examples: ['Кастомные секции и функции витрины', 'Логика каталога и коллекций', 'B2B-функциональность', 'Интеграции и сопровождение'],
    },
    {
      id: 'automation',
      project: 'trading-automation',
      title: 'Автоматизация и интеграции',
      summary:
        'Боты, API-интеграции и обработка данных, которые снимают с команды рутину и связывают сервисы, которыми вы уже пользуетесь.',
      examples: ['API-интеграции', 'Telegram-боты и уведомления', 'Обработка данных', 'Автоматизация бизнес-процессов'],
    },
    {
      id: 'existing-products',
      title: 'Развитие существующих продуктов',
      summary:
        'Подключаюсь к работающему продукту: новые функции, исправление ошибок, рефакторинг того, что тормозит команду, и техническое сопровождение.',
      examples: ['Новая функциональность', 'Исправление ошибок', 'Рефакторинг', 'Техническое сопровождение'],
    },
    {
      id: 'agencies',
      title: 'Партнёрство с агентствами',
      summary:
        'Независимый разработчик, на которого агентство может положиться: разовый проект, субподряд или долгосрочное техническое партнёрство.',
      examples: ['Проектная разработка', 'Субподряд под вашим брендом', 'Долгосрочное техническое партнёрство'],
    },
  ],
};
