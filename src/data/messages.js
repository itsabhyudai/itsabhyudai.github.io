// Fictional conversations for the Messages app. None of these are real
// people. `me: true` = a message sent by Abhyudai.
export const threads = [
  {
    id: "recruiter",
    name: "A Recruiter 👀",
    initials: "AR",
    time: "11:41 AM",
    pinned: true,
    messages: [
      { me: false, text: "hi! saw your RAG project on GitHub. is the per-user Pinecone namespace thing your idea?" },
      { me: true, text: "yes 🙂 it makes user isolation and deletion one clean operation" },
      { me: false, text: "love that. are you open to a quick chat this week?" },
      { me: true, text: "always. my email is in the dock — well, in Mail. well, it's itsabhyudai@gmail.com" },
    ],
  },
  {
    id: "server",
    name: "Production Server",
    initials: "PS",
    time: "3:02 AM",
    pinned: true,
    messages: [
      { me: false, text: "it's 3am. the primary LLM provider is down." },
      { me: true, text: "fallback provider kicked in automatically. go back to sleep" },
      { me: false, text: "…you planned for this?" },
      { me: true, text: "I plan for everything at 3am except sleep" },
    ],
  },
  {
    id: "claude",
    name: "Claude",
    initials: "C",
    time: "10:24 AM",
    pinned: true,
    messages: [
      { me: true, text: "can you fix this bug" },
      { me: false, text: "Happy to help! This is the fourth time we've looked at this function today, by the way." },
      { me: true, text: "it's a very important function" },
      { me: false, text: "Clearly. Have you tried reading the error message?" },
    ],
  },
  {
    id: "llm",
    name: "The LLM",
    initials: "LL",
    time: "Yesterday",
    messages: [
      { me: false, text: "here's your answer, with three citations 📚" },
      { me: true, text: "two of those papers don't exist" },
      { me: false, text: "they exist in spirit" },
      { me: true, text: "this is exactly why my answers are grounded in the retrieved context only" },
    ],
  },
  {
    id: "teammate",
    name: "Future Teammate",
    initials: "FT",
    time: "Yesterday",
    messages: [
      { me: false, text: "heard you're joining the team. what do you bring?" },
      { me: true, text: "structured outputs, honest evals and a strong opinion about timeouts" },
      { me: false, text: "and snacks?" },
      { me: true, text: "and snacks." },
    ],
  },
  {
    id: "json",
    name: "JSON Parser",
    initials: "JP",
    time: "Tuesday",
    messages: [
      { me: false, text: "Unexpected token '`' at position 0" },
      { me: true, text: "the model wrapped it in markdown again didn't it" },
      { me: false, text: "```json" },
      { me: true, text: "schema validation + retry it is" },
    ],
  },
];

export const autoReply =
  "thanks for the message! this is a demo inbox, so I won't see it here — email me at itsabhyudai@gmail.com and I'll reply for real.";
