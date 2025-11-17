
import { Level } from './types';

export const LEVELS: Level[] = [
  { id: 1, title: 'Ниво 1', description: 'Делимост на 2', questions: 10 },
  { id: 2, title: 'Ниво 2', description: 'Делимост на 10', questions: 10 },
  { id: 3, title: 'Ниво 3', description: 'Делимост на 5', questions: 10 },
  { id: 4, title: 'Ниво 4', description: 'Делимост на 3', questions: 10 },
  { id: 5, title: 'Ниво 5', description: 'Общи задачи за 2, 3, 5, 10', questions: 10 },
  { id: 6, title: 'Ниво 6', description: 'Дели се на едно, но не и на други', questions: 10 },
  { id: 7, title: 'Ниво 7', description: 'Дели се на точно две от числата 2, 3, 5, 10', questions: 10 },
  { id: 8, title: 'Ниво 8', description: 'Делимост на 9', questions: 10 },
  { id: 9, title: 'Ниво 9', description: 'Делимост на 4', questions: 10 },
  { id: 10, title: 'Ниво 10', description: 'Супер предизвикателство', questions: 20 },
];

export const TIME_OPTIONS = [0, 2, 3, 4, 5, 6]; // 0 means untimed
