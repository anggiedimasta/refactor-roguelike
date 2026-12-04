export type Lang = 'js' | 'py' | 'go';

export interface RoomOption {
  id: string;
  label: string;
  diff: string;
  tests_pass: boolean;
}

export interface Room {
  id: string;
  lang: Lang;
  smell: string;
  title: string;
  code: string;
  options: RoomOption[];
  correct: string;
  explanation: string;
  difficulty: 1 | 2 | 3;
}
