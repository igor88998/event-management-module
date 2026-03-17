export interface EventEntity {
  id: string;
  title: string;
  date: string;
  location: string;
  shortDescription: string;
  description: string;
}

export const EVENTS: EventEntity[] = [
  {
    id: '1',
    title: 'JavaScript Meetup',
    date: '2026-04-10T18:00:00.000Z',
    location: 'Kyiv',
    shortDescription: 'Невеликий міт‑ап для JavaScript розробників.',
    description:
      'Подія для розробників, які працюють з JavaScript, TypeScript та сучасними фреймворками.',
  },
  {
    id: '2',
    title: 'Node.js Conference',
    date: '2026-05-02T09:00:00.000Z',
    location: 'Lviv',
    shortDescription: 'Одноденна конференція, присвячена Node.js та екосистемі.',
    description:
      'Повний день доповідей про Node.js, NestJS, мікросервіси, черги та побудову бекенд‑архітектур.',
  },
  {
    id: '3',
    title: 'Frontend Workshop',
    date: '2026-06-15T17:30:00.000Z',
    location: 'Online',
    shortDescription: 'Практичний воркшоп з сучасного фронтенду.',
    description:
      'Практична сесія по побудові невеликого фронтенд‑модуля на базі Next.js, React та Tailwind CSS.',
  },
];

