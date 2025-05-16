// AI model provider and model list for dropdowns
export const AI_PROVIDERS = [
  {
    name: "OpenAI",
    value: "openai",
    models: [
      { name: "GPT-4o", value: "gpt-4o" },
      { name: "GPT-4 Turbo", value: "gpt-4-turbo" },
      { name: "GPT-3.5 Turbo", value: "gpt-3.5-turbo" },
    ],
  },
  {
    name: "Groq",
    value: "groq",
    models: [
      { name: "Llama 3 70B", value: "llama3-70b" },
      { name: "Llama 3 8B", value: "llama3-8b" },
    ],
  },
  // Add more providers and models as needed
];
