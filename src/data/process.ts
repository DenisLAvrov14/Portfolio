import type { Locale } from '@/i18n';

export interface ProcessStep {
  id: string;
  title: string;
  description: string;
}

export const processSteps: Record<Locale, ProcessStep[]> = {
  en: [
    { id: 'discovery', title: 'Discovery', description: 'We discuss the project, requirements, goals and the results you expect.' },
    { id: 'planning', title: 'Planning', description: 'I choose the technical approach and plan the architecture and stages.' },
    { id: 'development', title: 'Development', description: 'Features ship stage by stage, with working results shown along the way.' },
    { id: 'launch', title: 'Launch', description: 'Testing, infrastructure and the production launch itself.' },
    { id: 'support', title: 'Support & Improvement', description: 'Ongoing support, fixes and the next round of improvements.' },
  ],
  ru: [
    { id: 'discovery', title: 'Знакомство', description: 'Обсуждаем проект, требования, задачи и ожидаемый результат.' },
    { id: 'planning', title: 'Планирование', description: 'Выбираю технический подход, проектирую архитектуру и этапы работы.' },
    { id: 'development', title: 'Разработка', description: 'Делаю функциональность поэтапно и показываю промежуточные результаты.' },
    { id: 'launch', title: 'Запуск', description: 'Тестирование, подготовка инфраструктуры и выход в продакшн.' },
    { id: 'support', title: 'Поддержка и развитие', description: 'Сопровождение, исправление ошибок и следующие улучшения.' },
  ],
};
