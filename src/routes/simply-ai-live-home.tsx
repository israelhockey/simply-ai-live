import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/simply-ai-live-home")({
  beforeLoad: () => {
    throw redirect({ to: "/learnaitoday" });
  },
  component: () => null,
});
