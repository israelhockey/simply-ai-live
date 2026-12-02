import { classImage } from "./class-images";

export type ClassBrand = {
  tint: string;
  accent: string;
  label: string;
  highlights: string[];
  image: string;
};

const BRANDS: Record<string, Omit<ClassBrand, "image">> = {
  "chatgpt-for-absolute-beginners": {
    tint: "#12615f",
    accent: "#4fd1c5",
    label: "ChatGPT basics",
    highlights: ["Live screen share", "Ask anything", "No jargon"],
  },
  "build-your-first-website-with-ai": {
    tint: "#1447e6",
    accent: "#93c5fd",
    label: "Website building",
    highlights: ["Build as we go", "Real page online", "Copy templates"],
  },
  "ai-for-small-business": {
    tint: "#5b2a7a",
    accent: "#d8b4fe",
    label: "Small business",
    highlights: ["Time-saving setups", "Customer replies", "Simple tools"],
  },
  "ai-for-everyday-life": {
    tint: "#0b1f45",
    accent: "#7dd3fc",
    label: "Everyday AI",
    highlights: ["Home & family", "Photos & letters", "Practise together"],
  },
  "five-things-with-ai-today": {
    tint: "#b4451c",
    accent: "#fdba74",
    label: "Quick wins",
    highlights: ["Five fast wins", "Under an hour", "Take-home notes"],
  },
};

const FALLBACK: Omit<ClassBrand, "image"> = {
  tint: "#0b1f45",
  accent: "#7dd3fc",
  label: "Live class",
  highlights: ["Live and friendly", "Beginner pace", "Questions welcome"],
};

export function classBrand(slug: string): ClassBrand {
  return { ...(BRANDS[slug] ?? FALLBACK), image: classImage(slug) };
}
