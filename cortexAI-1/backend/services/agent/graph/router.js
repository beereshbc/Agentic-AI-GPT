import { getModel } from "../config/llmModel";

export const router = async (userQuery: string): Promise<string> => {
  const llm = getModel("router");

  const prompt = `Classify the user query into one of the following categories:
chat, search, coding, pdf, ppt, image

Rules:
- chat: General conversation, explanations, learning, general questions.
- search: Current events, latest information, news, recent developments, internet lookup.
- coding: Generate code, debug code, build projects, software architecture, API design.
- pdf: Generate PDFs or ask questions about PDF document context.
- ppt: Generate presentations (PPT/slides) or ask questions about PPT context.
- image: Generate, edit, or analyze images.

Return ONLY one word from the list above (chat, search, coding, pdf, ppt, image) with no punctuation or extra text.

User Query: ${userQuery}`;

  // Example invocation (adjust method to match your llmModel wrapper)
  const response = await llm.invoke(prompt);
  return response.trim().toLowerCase();
};