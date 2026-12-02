export type PromptGroup = {
  id: string;
  title: string;
  blurb: string;
  accent: string;
  prompts: { title: string; text: string }[];
};

export const PROMPT_GROUPS: PromptGroup[] = [
  {
    id: "everyday",
    title: "Everyday life",
    blurb: "Letters, plans, health questions and family jobs — written for you in seconds.",
    accent: "bg-joy-teal text-primary-foreground",
    prompts: [
      {
        title: "Explain anything simply",
        text: "Explain [topic] to me in plain English, as if I have never heard of it. Use short sentences and one everyday example. No jargon.",
      },
      {
        title: "Write a friendly letter",
        text: "Write a warm, polite letter to [person] about [subject]. Keep it under 200 words and make it sound like a real person wrote it.",
      },
      {
        title: "Complain politely and get results",
        text: "Write a firm but polite complaint to [company] about [problem]. Include what happened, what I want them to do, and a clear deadline.",
      },
      {
        title: "Plan the week's meals",
        text: "Plan 7 simple dinners for [number] people. Budget-friendly, nothing complicated, and give me one shopping list at the end.",
      },
      {
        title: "Make sense of a letter",
        text: "I am going to paste a letter I received. Tell me in simple words what it means, what I need to do, and by when. Ask me if anything is unclear.",
      },
      {
        title: "Questions for the doctor",
        text: "I have an appointment about [issue]. Give me 8 clear questions to ask, and explain why each one matters. Do not give me medical advice.",
      },
      {
        title: "Plan a trip",
        text: "Plan a [number]-day trip to [place] for someone who prefers a relaxed pace. Include rough costs and one rest morning each day.",
      },
      {
        title: "Write a speech or toast",
        text: "Write a 2-minute toast for [occasion] for [person]. Warm, a little funny, nothing embarrassing. Here are three things about them: [details].",
      },
      {
        title: "Tidy up my writing",
        text: "Improve the spelling, grammar and flow of the text below without changing my voice. Show me the corrected version only.",
      },
      {
        title: "Sell something online",
        text: "Write an honest listing for [item] to sell secondhand. Include condition, size, and why someone would want it. Friendly, not pushy.",
      },
      {
        title: "Understand a bill",
        text: "Here is my [utility/phone] bill. Explain each charge in plain words and tell me which ones are worth questioning.",
      },
      {
        title: "Help with a difficult conversation",
        text: "Help me talk to [person] about [subject] kindly. Give me an opening line, two things to avoid saying, and a calm way to finish.",
      },
    ],
  },
  {
    id: "business",
    title: "Small business",
    blurb: "Customer emails, posts, pricing and admin — done before your coffee is cold.",
    accent: "bg-joy-blue text-primary-foreground",
    prompts: [
      {
        title: "Reply to a customer",
        text: "Write a friendly reply to this customer message. Be helpful, apologise if needed, and end with a clear next step. Keep it short.",
      },
      {
        title: "A month of social posts",
        text: "Write 12 short social posts for my [type] business in [town]. Mix tips, behind-the-scenes and offers. No hashtags-only posts, no hype.",
      },
      {
        title: "Describe what I sell",
        text: "Write a 100-word description of [product/service] for people who are not experts. Focus on what it does for them, not features.",
      },
      {
        title: "Quote or estimate",
        text: "Draft a professional quote for [job]. Include scope, what is not included, timings, price and payment terms. Polite and clear.",
      },
      {
        title: "Chase a late invoice",
        text: "Write a polite reminder about invoice [number], [days] days overdue. Keep the relationship warm but make the ask obvious.",
      },
      {
        title: "Turn reviews into marketing",
        text: "Here are some customer reviews. Pull out the three things people love most and write one short paragraph I can use on my website.",
      },
      {
        title: "Job advert",
        text: "Write a job advert for a [role] at my small [type] business. Honest about the work, warm in tone, and under 250 words.",
      },
      {
        title: "Price with confidence",
        text: "Help me think through pricing for [service]. Ask me questions about my costs and time first, then suggest three price options.",
      },
      {
        title: "Simple business plan",
        text: "Help me write a one-page plan for [idea]: who it is for, what I sell, how people find me, what it costs and what I need to earn.",
      },
      {
        title: "Newsletter in five minutes",
        text: "Write a short monthly email to my customers about [news]. Friendly, useful, one clear call to action, under 250 words.",
      },
      {
        title: "Prepare for a meeting",
        text: "I am meeting [who] about [subject]. Give me an agenda, the three questions I must ask, and one thing I should prepare in advance.",
      },
      {
        title: "Summarise a long document",
        text: "Summarise the document below in 10 bullet points, then tell me the three things that could cost me money if I miss them.",
      },
    ],
  },
  {
    id: "confidence",
    title: "Staying safe and getting better answers",
    blurb: "Small habits that make AI far more useful — and keep your private details private.",
    accent: "bg-joy-pink text-primary-foreground",
    prompts: [
      {
        title: "Ask it to interview you",
        text: "Before you answer, ask me up to five questions so your answer fits my situation properly.",
      },
      {
        title: "Get a second opinion",
        text: "Give me the strongest argument against what you just told me, and tell me how confident you are.",
      },
      {
        title: "Check for made-up facts",
        text: "Which parts of your answer might be wrong or out of date? List anything I should double-check myself.",
      },
      {
        title: "Change the tone",
        text: "Rewrite that in three versions: warmer, shorter, and more formal. Keep the meaning the same.",
      },
      {
        title: "Keep private things private",
        text: "Rewrite this text with all names, addresses, account numbers and dates of birth removed or replaced with placeholders.",
      },
      {
        title: "Spot a scam message",
        text: "Here is a message I received. Tell me the warning signs of a scam in it and what I should do next. Do not click anything for me.",
      },
    ],
  },
];

export const PROMPT_COUNT = PROMPT_GROUPS.reduce((n, g) => n + g.prompts.length, 0);
