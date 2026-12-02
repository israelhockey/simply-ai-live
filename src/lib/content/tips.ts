export type TipSection = {
  heading: string;
  body: string[];
  bullets?: string[];
  prompt?: string;
  promptLabel?: string;
};

export type Tip = {
  slug: string;
  title: string;
  description: string;
  readMinutes: number;
  accent: string;
  intro: string;
  quickWins?: string[];
  sections: TipSection[];
  mistakes?: string[];
  faqs?: { q: string; a: string }[];
  takeaway: string;
};

export const TIPS: Tip[] = [
  {
    slug: "is-chatgpt-safe",
    title: "Is ChatGPT safe to use?",
    description:
      "A plain-English look at what happens to what you type, what to never share, the settings to change today, and how to catch confident nonsense.",
    readMinutes: 6,
    accent: "bg-joy-teal text-primary-foreground",
    intro:
      "Short answer: yes, for everyday things, as long as you treat it like a very capable stranger rather than a private diary. Here is exactly what to change, what to avoid, and how to check what it tells you.",
    quickWins: [
      "Turn off 'improve the model for everyone' in Settings → Data controls (2 minutes).",
      "Swap real names and numbers for placeholders like [CLIENT NAME] before pasting.",
      "Ask 'what in this answer might be wrong or out of date?' before you act on it.",
    ],
    sections: [
      {
        heading: "What actually happens to what you type",
        body: [
          "Your words travel over the internet to the company running the tool, are answered by their computers, and — depending on one setting — may be kept and used to help train future versions.",
          "Nobody is sitting reading your chats for fun. But 'stored on someone else's computer' is the right mental model, the same as an email you send.",
        ],
        bullets: [
          "Chat history: on by default, so you can find old conversations.",
          "Training on your chats: usually on by default, and switchable off.",
          "Temporary chat: a one-off conversation that is not saved at all.",
        ],
      },
      {
        heading: "The five-minute privacy setup",
        body: [
          "Do this once and you can relax afterwards. In ChatGPT, click your name or picture at the bottom left, then Settings, then Data controls.",
        ],
        bullets: [
          "Turn off 'Improve the model for everyone'.",
          "Use 'Temporary chat' for anything sensitive — it disappears afterwards.",
          "Delete old conversations you would not want read aloud.",
          "Use a strong, unique password and turn on two-step login.",
        ],
      },
      {
        heading: "Things to never paste in",
        body: [
          "Treat these as off limits, in any AI tool, no matter how convenient it feels in the moment.",
        ],
        bullets: [
          "Bank details, card numbers, passwords or PINs.",
          "Passport, national insurance or ID numbers.",
          "Someone else's medical or financial information.",
          "Work documents covered by a confidentiality agreement.",
        ],
        promptLabel: "Safe way to get help with a real document",
        prompt:
          "Here is a letter with the personal details replaced by placeholders like [NAME] and [ACCOUNT NUMBER]. Please rewrite it so it is polite, clear and under 200 words, and keep the placeholders exactly as they are.",
      },
      {
        heading: "The bigger risk: it can be confidently wrong",
        body: [
          "AI writes fluently even when it is mistaken, and it never sounds unsure. For most people that is the real danger — not privacy, but believing something untrue because it was well written.",
          "It is especially shaky on prices, dates, opening hours, law, medical advice, and anything that changed recently.",
        ],
        promptLabel: "Paste this after any answer that matters",
        prompt:
          "Which parts of that answer are you least confident about, and which parts should I verify with an official source? List them as bullet points, shortest first.",
      },
      {
        heading: "How to check something in under a minute",
        body: [
          "You do not need to be technical to fact-check. You need one habit: never let AI be your only source for anything with money, health or a deadline attached.",
        ],
        bullets: [
          "Search the key claim in your normal search engine and look for an official site.",
          "For anything about a company, check that company's own page.",
          "For health or legal matters, treat AI as a way to prepare questions, not answers.",
        ],
      },
    ],
    mistakes: [
      "Pasting a full bank statement to 'help work out my spending'.",
      "Trusting a phone number, price or opening time it invented.",
      "Assuming a private-looking chat window means a private conversation.",
    ],
    faqs: [
      {
        q: "Can other people see my chats?",
        a: "Not other users, no. Your conversations are not shared publicly or shown to anyone else using the tool.",
      },
      {
        q: "Is the free version less safe than the paid one?",
        a: "The safety settings are the same. Paid mostly buys you speed and better models, not extra privacy.",
      },
      {
        q: "Should I use my real name?",
        a: "It is fine for the account. Inside conversations, there is rarely a reason to include full names of other people.",
      },
    ],
    takeaway:
      "Change one setting, keep private numbers out, and fact-check anything with money or health attached. Then use it freely.",
  },
  {
    slug: "ai-for-grandparents",
    title: "AI for grandparents: five lovely things to try",
    description:
      "Gentle, joyful ways to use AI with your family — bedtime stories, endless 'why' questions, cards you never know how to start, and memories worth keeping.",
    readMinutes: 5,
    accent: "bg-joy-pink text-primary-foreground",
    intro:
      "You do not need to become technical to enjoy this. These are five things our students try in their first week and end up showing everyone at Sunday lunch. Each one takes about ten minutes.",
    quickWins: [
      "Copy a prompt below, change the names, and press send.",
      "Read the result out loud — you will instantly know what to tweak.",
      "Ask for it 'warmer', 'shorter' or 'sillier' until it sounds like you.",
    ],
    sections: [
      {
        heading: "1. A bedtime story starring your grandchild",
        body: [
          "The trick is detail: a name, an age, one fear or one favourite thing, and how you want it to end. The more you give, the more it sounds personal rather than generic.",
        ],
        promptLabel: "Copy and change the names",
        prompt:
          "Write a gentle 5-minute bedtime story for a 6-year-old called Maya who is a bit scared of the dark and loves foxes. Make her brave in a quiet way, use short sentences, and end with her feeling safe and sleepy.",
      },
      {
        heading: "2. Answer the endless 'why' questions",
        body: [
          "Ask for the answer at a specific age and you get something you can read straight out loud, instead of a textbook paragraph.",
        ],
        promptLabel: "Try it",
        prompt:
          "Explain why the sky is blue to a curious 7-year-old, in under 100 words, then give me one simple thing we can try at home to see it for ourselves.",
      },
      {
        heading: "3. Write the card you never know how to start",
        body: [
          "Give it three true facts about the person and the occasion. Then edit — the goal is a first line that unsticks you, not a finished card written by a machine.",
        ],
        promptLabel: "Try it",
        prompt:
          "Help me write a 60th birthday card for my brother David. He is funny, a terrible gardener, and has just retired. Give me three different openings: one warm, one funny, one short.",
      },
      {
        heading: "4. Turn family stories into something to keep",
        body: [
          "Type a memory roughly, spelling mistakes and all, and ask it to tidy the writing without changing your voice. Print it and put it in a folder. That is an heirloom, built ten minutes at a time.",
        ],
        promptLabel: "Try it",
        prompt:
          "I am going to type a family memory roughly. Tidy the spelling and punctuation, keep my exact words and voice wherever possible, do not add anything I did not say, and give it a simple title.",
      },
      {
        heading: "5. Plan a visit everyone actually enjoys",
        body: [
          "Mixed ages, different energy levels and a budget are exactly the sort of fiddly problem it is good at.",
        ],
        promptLabel: "Try it",
        prompt:
          "Plan a Saturday for a 4-year-old, a 12-year-old and two grandparents in their seventies near [YOUR TOWN]. Include rest breaks, somewhere warm for lunch, a total budget of [£X], and a wet-weather alternative.",
      },
    ],
    mistakes: [
      "Being too vague — 'write a story' gives you a very forgettable story.",
      "Accepting the first version; the second and third are almost always better.",
      "Forgetting you can just say 'that is not quite right, more like this'.",
    ],
    faqs: [
      {
        q: "Do I need to pay for anything?",
        a: "No. Everything here works on the free version.",
      },
      {
        q: "What if I type it wrong?",
        a: "It copes with typos and rambling perfectly well. Write like you talk.",
      },
    ],
    takeaway:
      "Pick one tonight, use the prompt exactly as written, then change one detail. Ten minutes, and it usually gets a laugh.",
  },
  {
    slug: "first-ten-minutes-with-ai",
    title: "Your first ten minutes with AI",
    description:
      "Exactly what to open, what to type first, how to get a genuinely useful answer, and the three phrases that improve every reply.",
    readMinutes: 5,
    accent: "bg-joy-blue text-primary-foreground",
    intro:
      "No setup headaches, no jargon. This is the shortest path from curious to actually useful, minute by minute. Keep this page open beside the other window.",
    quickWins: [
      "Go to chatgpt.com — no app or install needed.",
      "Type in full sentences, like you are asking a helpful colleague.",
      "Say 'shorter', 'warmer' or 'give me three options' to improve any answer.",
    ],
    sections: [
      {
        heading: "Minutes 1–2: open it",
        body: [
          "Go to chatgpt.com in your normal web browser. It is free to use. Creating an account keeps your history, which is genuinely handy once you find a reply you liked.",
          "You will see a single box at the bottom of the screen. That is the whole interface. There is nothing else to learn.",
        ],
      },
      {
        heading: "Minutes 3–5: your first message",
        body: [
          "Do not start with 'hello'. Start with something that shows you what it is for.",
        ],
        promptLabel: "Paste this first",
        prompt:
          "You are helping someone who has never used AI before. Ask me three questions about my typical week, then suggest one specific task you could take off my hands and show me exactly what you would produce.",
      },
      {
        heading: "Minutes 6–8: the three magic phrases",
        body: [
          "You never have to write the perfect request. You steer it afterwards, in ordinary words.",
        ],
        bullets: [
          "'Shorter.' — cuts the waffle instantly.",
          "'Give me three versions.' — turns one guess into a choice.",
          "'That is not quite it — more like this: …' — the single most useful sentence there is.",
        ],
      },
      {
        heading: "Minutes 9–10: the ingredients of a good request",
        body: [
          "Every strong prompt has four parts. You can say them in one sentence.",
        ],
        bullets: [
          "Who it is for: 'for a nervous first-time customer'.",
          "What you want: 'a three-sentence reply'.",
          "The tone: 'friendly but professional'.",
          "The facts: names, dates, numbers, and what to avoid saying.",
        ],
        promptLabel: "The template",
        prompt:
          "Write [what you want] for [who it is for], in a [tone] tone. Here are the facts you must use: [facts]. Do not mention [anything to avoid]. Keep it under [X] words.",
      },
    ],
    mistakes: [
      "Typing two or three words and judging it on the vague answer you get back.",
      "Starting a brand new chat when you could have just said 'try again, shorter'.",
      "Assuming it remembers a conversation you had last week unless you remind it.",
    ],
    faqs: [
      {
        q: "Can I break it?",
        a: "No. There is nothing to break and nobody is watching. Being blunt with it gets better results.",
      },
      {
        q: "Do I need the paid version?",
        a: "Not to start. Try the free one for a fortnight first.",
      },
    ],
    takeaway:
      "Open it, paste the first prompt, then practise the three magic phrases. That is the whole skill.",
  },
  {
    slug: "spotting-ai-scams",
    title: "How to spot an AI-made scam",
    description:
      "Scammers use the same tools you do. The new warning signs, fake voices and photos, and a family safe-word plan that takes five minutes to set up.",
    readMinutes: 6,
    accent: "bg-joy-yellow text-foreground",
    intro:
      "The technology that writes your birthday card also writes very convincing scam messages, clones voices from a few seconds of audio, and creates photos of people who do not exist. Here is what still gives them away.",
    quickWins: [
      "Agree a family safe word today and tell everyone, including the grandchildren.",
      "Never call back a number given in the message — use one you already have.",
      "Any deadline plus a payment request is a stop sign, no matter who it appears to be from.",
    ],
    sections: [
      {
        heading: "The old advice is out of date",
        body: [
          "For years we were told to look for bad spelling and clumsy grammar. AI has removed that clue completely. Scam messages now read beautifully.",
          "So judge the request, not the writing. What are they actually asking you to do, and how quickly?",
        ],
      },
      {
        heading: "The pattern that never changes",
        body: [
          "Almost every scam, however modern, contains the same three ingredients. Spot two of them together and stop.",
        ],
        bullets: [
          "Urgency: 'today', 'within the hour', 'your account will be closed'.",
          "Secrecy: 'don't tell anyone', 'don't mention it to the bank'.",
          "An unusual payment: transfer, gift cards, crypto, or reading out a code.",
        ],
      },
      {
        heading: "Voices and faces can be faked",
        body: [
          "A few seconds of someone's voice from a social media video is enough to imitate them on the phone. A distressed 'Mum, it's me, I've lost my phone' message is now trivially easy to fake.",
          "This is why a safe word matters. It is a word only your family knows, never written down online, asked for whenever money or urgency is involved.",
        ],
        bullets: [
          "Hang up and ring back on the number you already have saved.",
          "Ask something only the real person would know — not something findable online.",
          "Be suspicious of a new number 'because I lost my phone'.",
        ],
      },
      {
        heading: "Photos and websites that do not exist",
        body: [
          "Fake shops, fake charities and fake investment sites can now be built in an afternoon, complete with smiling staff photos of people who have never existed.",
        ],
        bullets: [
          "Check for a real address and landline, then search that address separately.",
          "Look at hands, ears and text in photos — AI still gets these subtly wrong.",
          "Pay by card, never by bank transfer, with anyone you have not bought from before.",
        ],
      },
      {
        heading: "Use AI to check AI",
        body: [
          "This is one of the best uses of the tool. Remove your personal details first, then ask it to be sceptical for you.",
        ],
        promptLabel: "Copy this",
        prompt:
          "Here is a message I received, with my personal details removed. Act as a fraud investigator: list every warning sign, explain what the sender is really trying to get me to do, and tell me the safest next step. Be blunt.",
      },
    ],
    mistakes: [
      "Calling the number printed in the suspicious message.",
      "Feeling too embarrassed to check with family before paying.",
      "Assuming a caller is genuine because they knew your name and address — those are easy to find.",
    ],
    faqs: [
      {
        q: "What if I already replied?",
        a: "Replying alone is not a disaster. Stop the conversation, do not send money, and contact your bank if you shared any financial detail.",
      },
      {
        q: "Who should I report it to?",
        a: "Your bank first if money is involved, then your country's fraud reporting service. Reporting helps others even when nothing was lost.",
      },
    ],
    takeaway:
      "Slow down, verify on a number you chose, agree a family safe word, and never feel rude for hanging up.",
  },
  {
    slug: "ai-for-small-business-owners",
    title: "Five hours a week back: AI for small business owners",
    description:
      "Where AI genuinely saves time in a small business, where it quietly costs you money, and the one paragraph that makes every answer sound like you.",
    readMinutes: 7,
    accent: "bg-joy-teal text-primary-foreground",
    intro:
      "Most owners we teach are not looking for a revolution. They want the admin to stop eating their evenings. Here is where the hours actually are, in order of payback.",
    quickWins: [
      "Write your 'business brief' once (below) and reuse it every time.",
      "Start with the reply you type most often — quotes, enquiries or chasers.",
      "Never send anything with a number in it that you have not checked yourself.",
    ],
    sections: [
      {
        heading: "Where it pays off fastest",
        body: [
          "These are drafts you edit, not decisions you delegate. Roughly a 70% first draft in seconds, and you keep the last 30%.",
        ],
        bullets: [
          "Customer replies and enquiry responses — the biggest single time sink.",
          "Quotes and proposals from rough notes.",
          "Product listings and descriptions in a consistent tone.",
          "Social posts: one idea turned into a week of variations.",
          "Summarising long documents, contracts or meeting notes into actions.",
          "Chasing invoices politely without dreading the wording.",
        ],
      },
      {
        heading: "The habit that makes the difference: your business brief",
        body: [
          "Write this once, keep it in a note, and paste it at the top of any request. It is the difference between generic AI slop and something that sounds like your business.",
        ],
        promptLabel: "Fill this in once, reuse forever",
        prompt:
          "Context about my business — use this in everything you write for me:\nWe are [business name], a [what you do] in [where].\nOur customers are typically [who they are and what they worry about].\nOur tone is [e.g. warm, straightforward, never pushy].\nWe never say [claims/phrases to avoid].\nOur key selling points are [1, 2, 3].\nAcknowledge this, then wait for my request.",
      },
      {
        heading: "A real example: the enquiry reply",
        body: [
          "This one prompt replaces the fifteen minutes you spend rewriting the same email each time.",
        ],
        promptLabel: "Paste after your business brief",
        prompt:
          "Here is a customer enquiry: [paste it]. Write three replies — one short and warm, one detailed, one that politely says we cannot help and suggests an alternative. Under 150 words each, no exclamation marks, and end with one clear next step.",
      },
      {
        heading: "Where it costs you money",
        body: [
          "The expensive mistakes all come from the same place: trusting output you cannot personally verify.",
        ],
        bullets: [
          "Legal wording in contracts, terms or employment matters.",
          "Tax figures, deadlines and thresholds — frequently out of date.",
          "Claims about your own numbers, stock or prices, which it will happily invent.",
          "Anything medical, safety-related or regulated in your trade.",
          "Publishing untouched AI text — customers can tell, and it flattens your voice.",
        ],
      },
      {
        heading: "Your first week, realistically",
        body: [
          "Do not try to automate the business. Pick one repetitive task and do it with AI every time for a week.",
        ],
        bullets: [
          "Day 1: write your business brief.",
          "Days 2–4: use it for one task only — your most repeated reply.",
          "Day 5: save the three prompts that worked into a note.",
          "Day 6: measure it. Even 30 minutes a day is over two hours a week.",
        ],
      },
    ],
    mistakes: [
      "Asking for 'a marketing strategy' and getting three pages of nothing you can use.",
      "Letting it invent statistics or testimonials — a real reputational risk.",
      "Rewriting the same context from scratch every session instead of pasting your brief.",
    ],
    faqs: [
      {
        q: "Will customers know it was AI?",
        a: "Only if you send it unedited. Your edits and your facts are what make it yours.",
      },
      {
        q: "Is it worth paying for?",
        a: "If it saves an hour a week, yes, easily. Try free for two weeks and see what you actually use.",
      },
    ],
    takeaway:
      "Write your business brief today, then give AI your single most repetitive weekly task. Measure the time. Expand from there.",
  },
  {
    slug: "what-ai-cannot-do",
    title: "What AI still cannot do (and probably shouldn't)",
    description:
      "An honest list of the limits, why they exist in plain English, and how to work around each one — so you can stop worrying about the rest.",
    readMinutes: 5,
    accent: "bg-joy-pink text-primary-foreground",
    intro:
      "Knowing the limits is what makes people relaxed about using it. Here is the honest list, each with a practical workaround rather than just a warning.",
    quickWins: [
      "Give it context every time — it knows nothing about you unless you say so.",
      "Never let it be the final word on money, health or law.",
      "If accuracy matters, ask for sources and check them yourself.",
    ],
    sections: [
      {
        heading: "It does not know you",
        body: [
          "Unless you tell it, it knows nothing about your life, your family, your business or last week. It is not being coy — there is genuinely nothing there.",
        ],
        bullets: [
          "Workaround: keep a short 'about me' paragraph in a note and paste it in.",
          "Workaround: use the memory or custom-instructions setting to store it once.",
        ],
      },
      {
        heading: "It cannot reliably tell you what is true",
        body: [
          "It predicts language that sounds right, which is usually true and occasionally invented — including sources, quotes and figures presented with total confidence.",
        ],
        bullets: [
          "Workaround: ask 'what should I verify here?' and check those items.",
          "Workaround: use it to prepare questions for a professional, not to replace one.",
        ],
      },
      {
        heading: "It cannot take responsibility",
        body: [
          "Legal, financial and medical decisions stay with you and the people you pay. No tool carries the consequence of a wrong answer — you do.",
        ],
      },
      {
        heading: "It cannot do the things only you can",
        body: [
          "It has not met your customers, sat with your family, or noticed the thing that felt off in a conversation. Judgement, taste and trust are still yours.",
        ],
        bullets: [
          "Workaround: let it do the first draft and the tidying; keep the deciding.",
        ],
      },
      {
        heading: "It does not really care",
        body: [
          "It can write kind words, and they can be genuinely useful when you are stuck for them. But the warmth your family and your customers feel comes from you.",
          "The best use of the time it saves is spending that time on people.",
        ],
      },
    ],
    mistakes: [
      "Treating a confident answer as a checked answer.",
      "Sending an AI-written condolence or apology without making it yours.",
      "Expecting it to remember something you told it in another conversation.",
    ],
    faqs: [
      {
        q: "Will it get better at these?",
        a: "At facts and reasoning, steadily. At taking responsibility for your decisions, no — that stays with you.",
      },
      {
        q: "So what is it genuinely good at?",
        a: "First drafts, explaining, summarising, brainstorming, and anything you can check in seconds.",
      },
    ],
    takeaway:
      "Treat it as a very fast assistant with no judgement and no memory of you. You stay the boss.",
  },
];

export function findTip(slug: string): Tip | undefined {
  return TIPS.find((t) => t.slug === slug);
}
