export type KitPrompt = { title: string; text: string };
export type KitPromptGroup = { id: string; title: string; blurb: string; prompts: KitPrompt[] };

export const KIT_PROMPT_GROUPS: KitPromptGroup[] = [
  {
    id: "everyday",
    title: "Everyday life",
    blurb: "Letters, plans, explanations and the little jobs that eat your afternoon.",
    prompts: [
      {
        title: "Explain it like I'm new to this",
        text: "Explain [topic] to me in plain English, as if I have never heard of it. Use short sentences, no jargon, and give me one everyday example.",
      },
      {
        title: "Write a polite complaint",
        text: "Write a polite but firm complaint email about [what happened]. I want [the outcome I'd like]. Keep it under 200 words and friendly in tone.",
      },
      {
        title: "Sum up something long",
        text: "Here is a long piece of text. Summarise it in 5 bullet points, then tell me the one thing I should actually do about it. Text: [paste it here]",
      },
      {
        title: "Meal plan for the week",
        text: "Make me a 7-day dinner plan for [number] people. Budget-friendly, [any dietary needs], nothing that takes more than 30 minutes. Include a shopping list grouped by aisle.",
      },
      {
        title: "Plan a trip",
        text: "Plan a [number]-day trip to [place] for [who is going]. We like [interests], we walk at a [slow/normal] pace, and our budget is [amount]. Give me a simple day-by-day plan.",
      },
      {
        title: "Understand a letter or bill",
        text: "I received this letter and I'm not sure what it means or what I need to do. Explain it simply and list the actions I need to take, with any deadlines. Letter: [paste it here]",
      },
      {
        title: "Write a card message",
        text: "Help me write a warm message for a [birthday/anniversary/sympathy] card for [who they are to me]. Give me 3 versions: short, heartfelt, and funny.",
      },
      {
        title: "Second opinion on a decision",
        text: "I'm deciding between [option A] and [option B]. Ask me 5 questions to understand my situation, then give me the pros and cons of each and your recommendation.",
      },
      {
        title: "Declutter a task list",
        text: "Here is everything on my plate this week. Group it, tell me what to do today, what can wait, and what I can drop entirely. List: [paste it here]",
      },
      {
        title: "Practise a difficult conversation",
        text: "Role-play as [person] so I can practise telling them [the thing]. Respond the way they realistically might, then afterwards give me feedback on how I handled it.",
      },
    ],
  },
  {
    id: "business",
    title: "Small business",
    blurb: "Customers, marketing, admin and pricing — without hiring anyone.",
    prompts: [
      {
        title: "Reply to an unhappy customer",
        text: "Write a reply to this customer complaint. Be warm, take responsibility where fair, and offer [what I can offer]. Keep it short. Complaint: [paste it here]",
      },
      {
        title: "A month of social posts",
        text: "I run [type of business] in [place]. Write 12 short social media posts for the next month. Friendly tone, no hashtags spam, each with a simple call to action.",
      },
      {
        title: "Describe what I sell",
        text: "Write a product description for [product]. Say who it's for, the problem it solves, and 3 reasons to buy. Plain English, under 120 words.",
      },
      {
        title: "Quote or proposal",
        text: "Write a simple quote for [customer] for [work]. Include what's included, what's not, the price of [amount], the timeline, and how to accept.",
      },
      {
        title: "Price with confidence",
        text: "I charge [current price] for [service]. My costs are [costs] and it takes [time]. Am I underpricing? Show the maths and suggest a fair price range.",
      },
      {
        title: "Find new customers",
        text: "I run [business] in [place]. Give me 10 low-cost ways to get new customers in the next 30 days, ranked by effort versus likely return.",
      },
      {
        title: "Turn one idea into five",
        text: "Take this idea and give me 5 different angles I could use in marketing: [idea]. For each, give me a headline and one sentence.",
      },
      {
        title: "Chase a late invoice",
        text: "Write a polite follow-up for an invoice that is [number] days overdue for [amount]. Give me a gentle version and a firmer version.",
      },
      {
        title: "Job advert",
        text: "Write a job advert for a [role] at my [business]. Include the day-to-day, what kind of person fits, pay of [amount], and how to apply.",
      },
      {
        title: "Weekly business check-in",
        text: "Act as my business coach. Ask me 5 questions about how last week went, then give me three priorities for next week.",
      },
    ],
  },
  {
    id: "getting-more",
    title: "Getting better answers",
    blurb: "The prompts that fix a bad answer instead of starting over.",
    prompts: [
      {
        title: "Make it sound like me",
        text: "Rewrite that in my voice. Here is a sample of how I write: [paste 2 of your own paragraphs]. Match the tone, not the content.",
      },
      {
        title: "Shorter and simpler",
        text: "Too long. Cut it in half, keep every important point, and use simpler words.",
      },
      {
        title: "Give me options",
        text: "Give me 3 different versions: one formal, one warm and friendly, one short and direct.",
      },
      {
        title: "Check yourself",
        text: "Before you answer, tell me what information you're missing. Then ask me for it.",
      },
      {
        title: "Show your working",
        text: "Explain how you got to that answer, step by step, and tell me how confident you are and why.",
      },
    ],
  },
];

export const KIT_PROMPT_COUNT = KIT_PROMPT_GROUPS.reduce((n, g) => n + g.prompts.length, 0);

export const KIT_FIRST_WEEK: { day: string; task: string; time: string }[] = [
  { day: "Day 1", task: "Open ChatGPT and ask it to explain something you've always wondered about.", time: "10 min" },
  { day: "Day 2", task: "Ask it to write one real email you've been putting off. Send it.", time: "10 min" },
  { day: "Day 3", task: "Paste in a letter, bill or long article and ask for a simple summary.", time: "10 min" },
  { day: "Day 4", task: "Ask for a plan: meals, a trip, a party, a project. Then ask it to change one thing.", time: "15 min" },
  { day: "Day 5", task: "Practise the follow-up. Say 'shorter', 'friendlier', 'make it sound like me'.", time: "10 min" },
  { day: "Day 6", task: "Try it on something for work or your business. One task, start to finish.", time: "20 min" },
  { day: "Day 7", task: "Pick your favourite thing from the week and save the prompt somewhere you'll find it.", time: "5 min" },
];

export const KIT_RECIPE: { label: string; detail: string }[] = [
  { label: "Who it's for", detail: "\"Write this for a customer who is upset but polite.\"" },
  { label: "What you want", detail: "\"I want an email that apologises and offers a refund.\"" },
  { label: "How long", detail: "\"Keep it under 150 words.\"" },
  { label: "What style", detail: "\"Warm, plain English, no jargon.\"" },
  { label: "Anything it must know", detail: "\"The order was 6 days late and cost £40.\"" },
];

export const KIT_SAFETY: { title: string; body: string }[] = [
  {
    title: "Never paste anything you wouldn't post publicly",
    body: "No bank details, passwords, ID numbers, medical records or other people's private information. Swap real names for [Customer] and add them back yourself afterwards.",
  },
  {
    title: "Assume it can be confidently wrong",
    body: "AI writes fluently even when it is mistaken. Check names, dates, prices, laws, medical and legal facts against a real source before you rely on them.",
  },
  {
    title: "It is not a doctor, lawyer or accountant",
    body: "Great for understanding your options and preparing questions. Not a replacement for a professional who knows your situation.",
  },
  {
    title: "Watch for scams that use AI",
    body: "Voices and photos can be faked. If a message or call asks for money urgently — even from someone you know — hang up and call them back on a number you already have.",
  },
  {
    title: "You own what you send it",
    body: "Read the settings. In ChatGPT you can turn off using your chats to train the model, and you can delete conversations at any time.",
  },
  {
    title: "Check before you send",
    body: "Read every AI-written message out loud once before it goes out. Your name is on it, not the robot's.",
  },
];

export const KIT_GLOSSARY: { term: string; meaning: string }[] = [
  { term: "AI", meaning: "Software that can understand and produce language, images or sound in a human-like way." },
  { term: "Prompt", meaning: "What you type in. Your instruction or question." },
  { term: "Chatbot", meaning: "The chat window you type into, like ChatGPT, Gemini or Claude." },
  { term: "Model", meaning: "The 'brain' behind the chatbot. Newer models are usually smarter and slower." },
  { term: "Hallucination", meaning: "When AI invents something that sounds right but isn't true." },
  { term: "Token", meaning: "A chunk of text the AI counts. Long documents use more of them." },
  { term: "Free vs Plus", meaning: "Free is plenty for everything in this kit. Paid gets you faster, smarter versions." },
  { term: "Chat history", meaning: "Your past conversations, saved in the sidebar so you can pick one back up." },
];

export const KIT_TOOLS: { name: string; use: string; cost: string }[] = [
  { name: "ChatGPT", use: "Your everyday all-rounder: writing, explaining, planning, ideas.", cost: "Free" },
  { name: "Google Gemini", use: "Handy if you live in Gmail and Google Docs.", cost: "Free" },
  { name: "Claude", use: "Lovely for long documents and careful, thoughtful writing.", cost: "Free" },
  { name: "Perplexity", use: "When you want answers with sources you can click and check.", cost: "Free" },
  { name: "Canva", use: "Posters, social posts and flyers with AI doing the hard part.", cost: "Free" },
  { name: "Otter / built-in voice notes", use: "Turns a recorded meeting into notes you can actually read.", cost: "Free tier" },
];

export const KIT_MISTAKES: { wrong: string; right: string }[] = [
  { wrong: "\"Write a post.\"", right: "\"Write a Facebook post for my bakery about our new sourdough, friendly, 3 sentences.\"" },
  { wrong: "Starting a brand new chat when the answer is close.", right: "Reply in the same chat: \"nearly — make it warmer and shorter.\"" },
  { wrong: "Accepting the first answer.", right: "Ask for 3 versions and pick the bits you like from each." },
  { wrong: "Trusting facts and figures blindly.", right: "Ask \"what's your source?\" and check anything that matters." },
  { wrong: "Pasting private details.", right: "Use [Name], [Address], [Amount] and fill them in yourself afterwards." },
];

export const KIT_CHECKLIST: string[] = [
  "Created a free account and signed in",
  "Asked my first question and got an answer",
  "Used one prompt from the Everyday list",
  "Asked a follow-up to improve an answer",
  "Told it to sound like me",
  "Summarised a long letter or article",
  "Used it for one real task at work or in my business",
  "Checked a fact it gave me against another source",
  "Turned off chat training in settings (if I want to)",
  "Saved my three favourite prompts somewhere handy",
];

export const KIT_FAQ: { q: string; a: string }[] = [
  {
    q: "Do I have to pay for anything in this kit?",
    a: "No. Everything here works on the free version of ChatGPT and the free tools listed above.",
  },
  {
    q: "Will it remember me?",
    a: "Within one conversation, yes. Start a new chat and it begins fresh — so keep related work in the same chat.",
  },
  {
    q: "What if the answer is wrong?",
    a: "Tell it. \"That's not right, [what's actually true] — try again.\" It will correct course.",
  },
  {
    q: "Is my typing being read by a person?",
    a: "Not by a person reading over your shoulder. Chats may be used to improve the system unless you turn that off in settings.",
  },
  {
    q: "I'm still stuck. Can someone show me?",
    a: "Yes — that's exactly what our live classes are for. Small, friendly, no jargon, and you can ask anything.",
  },
];
