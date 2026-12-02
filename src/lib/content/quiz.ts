export type QuizOption = {
  label: string;
  hint?: string;
  scores: Partial<Record<QuizSlug, number>>;
};

export type QuizSlug =
  | "five-things-with-ai-today"
  | "chatgpt-for-absolute-beginners"
  | "ai-for-everyday-life"
  | "ai-for-small-business"
  | "build-your-first-website-with-ai";

export const QUIZ_QUESTIONS: {
  id: string;
  question: string;
  options: QuizOption[];
}[] = [
  {
    id: "experience",
    question: "How much have you used AI so far?",
    options: [
      {
        label: "Never touched it",
        hint: "I have heard about it, that's all",
        scores: { "five-things-with-ai-today": 3, "chatgpt-for-absolute-beginners": 2 },
      },
      {
        label: "Tried it once or twice",
        scores: { "chatgpt-for-absolute-beginners": 3, "ai-for-everyday-life": 1 },
      },
      {
        label: "I use it now and then",
        scores: { "ai-for-everyday-life": 3, "ai-for-small-business": 1 },
      },
      {
        label: "Fairly comfortable, want more",
        scores: { "build-your-first-website-with-ai": 3, "ai-for-small-business": 2 },
      },
    ],
  },
  {
    id: "goal",
    question: "What would help you most right now?",
    options: [
      {
        label: "Everyday jobs at home",
        hint: "Letters, plans, questions, photos",
        scores: { "ai-for-everyday-life": 3, "chatgpt-for-absolute-beginners": 1 },
      },
      {
        label: "My business or work",
        scores: { "ai-for-small-business": 3 },
      },
      {
        label: "Building something online",
        hint: "A website or a simple page",
        scores: { "build-your-first-website-with-ai": 3 },
      },
      {
        label: "Just seeing what the fuss is about",
        scores: { "five-things-with-ai-today": 3 },
      },
    ],
  },
  {
    id: "budget",
    question: "How would you like to start?",
    options: [
      {
        label: "Free, please",
        scores: { "five-things-with-ai-today": 4 },
      },
      {
        label: "Happy to pay for a proper class",
        scores: {
          "chatgpt-for-absolute-beginners": 2,
          "ai-for-everyday-life": 2,
          "ai-for-small-business": 2,
          "build-your-first-website-with-ai": 2,
        },
      },
    ],
  },
  {
    id: "pace",
    question: "How do you like to learn?",
    options: [
      {
        label: "Slowly, with lots of questions",
        scores: { "chatgpt-for-absolute-beginners": 3, "five-things-with-ai-today": 1 },
      },
      {
        label: "Show me, then let me try",
        scores: { "ai-for-everyday-life": 2, "ai-for-small-business": 2 },
      },
      {
        label: "Hands on the keyboard from minute one",
        scores: { "build-your-first-website-with-ai": 3 },
      },
    ],
  },
];

export function scoreQuiz(answers: number[]): QuizSlug {
  const totals = new Map<QuizSlug, number>();
  QUIZ_QUESTIONS.forEach((q, qi) => {
    const choice = q.options[answers[qi] ?? -1];
    if (!choice) return;
    for (const [slug, value] of Object.entries(choice.scores)) {
      totals.set(slug as QuizSlug, (totals.get(slug as QuizSlug) ?? 0) + (value ?? 0));
    }
  });
  let best: QuizSlug = "five-things-with-ai-today";
  let bestScore = -1;
  for (const [slug, value] of totals) {
    if (value > bestScore) {
      best = slug;
      bestScore = value;
    }
  }
  return best;
}
