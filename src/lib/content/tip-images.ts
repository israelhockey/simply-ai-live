import safe from "@/assets/tips/is-chatgpt-safe.jpg";
import grandparents from "@/assets/tips/ai-for-grandparents.jpg";
import firstTen from "@/assets/tips/first-ten-minutes-with-ai.jpg";
import scams from "@/assets/tips/spotting-ai-scams.jpg";
import business from "@/assets/tips/ai-for-small-business-owners.jpg";
import cannotDo from "@/assets/tips/what-ai-cannot-do.jpg";

export const TIP_IMAGES: Record<string, string> = {
  "is-chatgpt-safe": safe,
  "ai-for-grandparents": grandparents,
  "first-ten-minutes-with-ai": firstTen,
  "spotting-ai-scams": scams,
  "ai-for-small-business-owners": business,
  "what-ai-cannot-do": cannotDo,
};

export const TIP_IMAGE_ALT: Record<string, string> = {
  "is-chatgpt-safe": "Illustration of a smiling older woman at a laptop beside a shield and padlock",
  "ai-for-grandparents": "Illustration of grandparents on a video call with their grandchildren",
  "first-ten-minutes-with-ai": "Illustration of a clock beside a laptop showing a first chat message",
  "spotting-ai-scams": "Illustration of a magnifying glass inspecting a suspicious email and phone message",
  "ai-for-small-business-owners": "Illustration of a shop owner with a checklist, invoice and clock",
  "what-ai-cannot-do": "Illustration of a shrugging robot beside a human hand holding a heart",
};
