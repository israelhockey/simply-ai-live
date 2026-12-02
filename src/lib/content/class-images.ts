import chatgpt from "@/assets/classes/chatgpt-for-absolute-beginners.jpg";
import website from "@/assets/classes/build-your-first-website-with-ai.jpg";
import business from "@/assets/classes/ai-for-small-business.jpg";
import everyday from "@/assets/classes/ai-for-everyday-life.jpg";
import fiveThings from "@/assets/classes/five-things-with-ai-today.jpg";

export const CLASS_IMAGES: Record<string, string> = {
  "chatgpt-for-absolute-beginners": chatgpt,
  "build-your-first-website-with-ai": website,
  "ai-for-small-business": business,
  "ai-for-everyday-life": everyday,
  "five-things-with-ai-today": fiveThings,
};

export function classImage(slug: string): string {
  return CLASS_IMAGES[slug] ?? everyday;
}
