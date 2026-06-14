export type Question = {
  q: string;
  options: string[];
  correct: number;
};

export const placementTest: Question[] = [
  {
    q: "2x + 6 = 14 tenglamada x nechaga teng?",
    options: ["2", "4", "6", "8"],
    correct: 1,
  },
  {
    q: "\"She ___ to school every day.\" Bo'sh joyga mos so'z?",
    options: ["go", "goes", "going", "gone"],
    correct: 1,
  },
  {
    q: "Suvning kimyoviy formulasi qaysi?",
    options: ["CO2", "O2", "H2O", "NaCl"],
    correct: 2,
  },
  {
    q: "12 ning 25% i nechaga teng?",
    options: ["2", "3", "4", "6"],
    correct: 1,
  },
  {
    q: "\"Tez\" so'zining inglizchasi qaysi?",
    options: ["slow", "fast", "small", "big"],
    correct: 1,
  },
];

export function recommendGroup(score: number, total: number): string {
  const ratio = score / total;
  if (ratio >= 0.8) return "Yuqori (Advanced) guruh";
  if (ratio >= 0.5) return "O'rta (Intermediate) guruh";
  return "Boshlang'ich (Beginner) guruh";
}
