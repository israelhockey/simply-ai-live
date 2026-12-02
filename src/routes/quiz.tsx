import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { listClasses } from "@/lib/public-data.functions";
import { QUIZ_QUESTIONS, scoreQuiz } from "@/lib/content/quiz";
import { ClassCard } from "@/components/site/ClassCard";
import { Reassurance } from "@/components/site/Reassurance";
import { useTimezone } from "@/hooks/use-timezone";

const classesQuery = queryOptions({ queryKey: ["classes"], queryFn: () => listClasses() });

export const Route = createFileRoute("/quiz")({
  loader: ({ context }) => context.queryClient.ensureQueryData(classesQuery),
  head: () => ({
    meta: [
      { property: "og:url", content: "https://simplyailive.com/quiz" },
      { title: "Which AI Class Is Right For Me? — Simply AI Live" },
      {
        name: "description",
        content:
          "Answer four friendly questions and we will recommend the one AI class that fits where you are today. No signup needed.",
      },
      { property: "og:title", content: "Which AI Class Is Right For Me?" },
      {
        property: "og:description",
        content: "Four questions, one clear recommendation. Made for complete beginners.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://simplyailive.com/quiz" }],
  }),
  component: QuizPage,
});

function QuizPage() {
  const { data: classes } = useSuspenseQuery(classesQuery);
  const { timezone } = useTimezone();
  const [answers, setAnswers] = useState<number[]>([]);
  const step = answers.length;
  const done = step >= QUIZ_QUESTIONS.length;

  const recommended = useMemo(() => {
    if (!done) return null;
    const slug = scoreQuiz(answers);
    return classes.find((c) => c.slug === slug) ?? classes[0] ?? null;
  }, [answers, classes, done]);

  return (
    <div className="container-page py-14">
      <header className="max-w-3xl">
        <p className="text-lg font-semibold uppercase tracking-widest text-joy-teal">
          Takes about a minute
        </p>
        <h1 className="mt-3 font-display text-6xl leading-none sm:text-7xl">
          WHICH CLASS IS <span className="text-joy-blue">RIGHT FOR ME?</span>
        </h1>
        <p className="mt-5 text-xl text-muted-foreground">
          Four questions, then one honest recommendation. Nothing to fill in, no email needed.
        </p>
      </header>

      {!done ? (
        <section className="mt-10 max-w-3xl rounded-[40px] bg-card p-8 shadow-lift md:p-12">
          <p className="text-lg font-semibold text-muted-foreground">
            Question {step + 1} of {QUIZ_QUESTIONS.length}
          </p>
          <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-joy-blue transition-all"
              style={{ width: `${(step / QUIZ_QUESTIONS.length) * 100}%` }}
            />
          </div>
          <h2 className="mt-6 font-display text-4xl">{QUIZ_QUESTIONS[step]!.question}</h2>
          <div className="mt-6 grid gap-4">
            {QUIZ_QUESTIONS[step]!.options.map((option, index) => (
              <button
                key={option.label}
                type="button"
                onClick={() => setAnswers((prev) => [...prev, index])}
                className="rounded-3xl border-4 border-secondary bg-background px-6 py-5 text-left text-xl font-semibold transition-colors hover:border-joy-blue hover:bg-secondary"
              >
                {option.label}
                {option.hint ? (
                  <span className="mt-1 block text-base font-normal text-muted-foreground">
                    {option.hint}
                  </span>
                ) : null}
              </button>
            ))}
          </div>
          {step > 0 ? (
            <button
              type="button"
              onClick={() => setAnswers((prev) => prev.slice(0, -1))}
              className="mt-6 text-lg font-bold text-joy-blue underline decoration-2 underline-offset-4"
            >
              Go back one question
            </button>
          ) : null}
        </section>
      ) : (
        <section className="mt-10">
          <div className="rounded-[40px] bg-joy-yellow p-8 shadow-lift md:p-12">
            <h2 className="font-display text-5xl leading-none">WE'D START YOU HERE</h2>
            <p className="mt-4 max-w-2xl text-xl font-medium">
              Based on your answers, this is the class we would put you in. You can always pick a
              different one — nothing is locked in.
            </p>
          </div>
          {recommended ? (
            <div className="mt-8 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
              <ClassCard klass={recommended} timezone={timezone} accentIndex={0} />
            </div>
          ) : (
            <p className="mt-8 text-xl text-muted-foreground">
              We could not load the classes just now. Please refresh the page.
            </p>
          )}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <button
              type="button"
              onClick={() => setAnswers([])}
              className="rounded-full border-4 border-joy-blue bg-card px-8 py-4 text-lg font-bold"
            >
              Start again
            </button>
            <Link
              to="/classes"
              className="rounded-full bg-joy-blue px-8 py-4 text-center text-lg font-bold text-primary-foreground"
            >
              See every class
            </Link>
          </div>
        </section>
      )}

      <section className="mt-14">
        <Reassurance />
      </section>
    </div>
  );
}
