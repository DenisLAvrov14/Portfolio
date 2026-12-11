import type { Locale } from '@/i18n';
import { contacts } from './contacts';

/**
 * Privacy notice. Describes what the site actually does — keep it in sync with
 * the code: the contact form (Web3Forms), localStorage keys, no cookies, no analytics.
 */
export const privacyUpdated = '2026-12-11';

interface PrivacySection {
  title: string;
  paragraphs: string[];
}

export const privacy: Record<Locale, { title: string; lead: string; updated: string; sections: PrivacySection[] }> = {
  en: {
    title: 'Privacy',
    lead: 'This site collects as little as possible: only what you send through the request form, and only to reply to you.',
    updated: 'Last updated',
    sections: [
      {
        title: 'Who is responsible',
        paragraphs: [`Denis Nesterov, independent developer based in Tbilisi, Georgia. Contact: ${contacts.email}.`],
      },
      {
        title: 'The request form',
        paragraphs: [
          'When you send a request, I receive your name, your email or Telegram handle, the topic and your message. I use them only to reply to you and to discuss your project — never for newsletters or advertising, and I don’t share them with anyone.',
          'The form is delivered by Web3Forms (web3forms.com), a service that forwards the request to my email inbox. Web3Forms processes the data only to deliver it.',
          'Requests are kept in my inbox for as long as we are in touch about your project. You can ask me to delete them at any time.',
        ],
      },
      {
        title: 'Cookies and analytics',
        paragraphs: [
          'The site does not use cookies, analytics or tracking of any kind. Fonts and images are served from this site, not from third parties.',
          'Two small values are stored in your browser’s local storage and never leave your device: your language choice (English or Russian), and the time of your last request — so the form can block spam and repeated sending.',
        ],
      },
      {
        title: 'Server logs',
        paragraphs: [
          'Like any website, the web server may keep short technical logs (IP address, browser, requested page) to keep the site secure and working. They are not used to identify visitors.',
        ],
      },
      {
        title: 'Your rights',
        paragraphs: [
          `You can ask what data I have about you, ask me to correct or delete it, or withdraw your consent — just write to ${contacts.email}.`,
        ],
      },
    ],
  },
  ru: {
    title: 'Конфиденциальность',
    lead: 'Сайт собирает минимум данных: только то, что вы отправляете через форму заявки, и только чтобы вам ответить.',
    updated: 'Обновлено',
    sections: [
      {
        title: 'Кто отвечает за данные',
        paragraphs: [`Денис Нестеров, независимый разработчик, Тбилиси, Грузия. Связь: ${contacts.email}.`],
      },
      {
        title: 'Форма заявки',
        paragraphs: [
          'Когда вы отправляете заявку, я получаю ваше имя, email или Telegram, тему и сообщение. Я использую их только чтобы ответить вам и обсудить проект — никаких рассылок и рекламы, и никому их не передаю.',
          'Заявку доставляет сервис Web3Forms (web3forms.com): он пересылает её мне на почту и обрабатывает данные только для доставки.',
          'Заявки хранятся в моей почте, пока мы общаемся по проекту. Вы в любой момент можете попросить их удалить.',
        ],
      },
      {
        title: 'Cookies и аналитика',
        paragraphs: [
          'Сайт не использует cookies, аналитику и любое отслеживание. Шрифты и изображения загружаются с этого сайта, а не со сторонних сервисов.',
          'В локальном хранилище браузера сохраняются два небольших значения, которые никуда не передаются: выбранный язык (английский или русский) и время последней заявки — чтобы форма могла блокировать спам и повторную отправку.',
        ],
      },
      {
        title: 'Журналы сервера',
        paragraphs: [
          'Как и любой сайт, веб-сервер может вести короткие технические журналы (IP-адрес, браузер, открытая страница), чтобы сайт работал и был защищён. Они не используются для идентификации посетителей.',
        ],
      },
      {
        title: 'Ваши права',
        paragraphs: [
          `Вы можете узнать, какие данные о вас у меня есть, попросить исправить или удалить их или отозвать согласие — просто напишите на ${contacts.email}.`,
        ],
      },
    ],
  },
};
