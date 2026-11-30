import { StateGraph } from "@langchain/langgraph";
import { agentState } from "./state";
import { router } from "./router";
import { chatAgent } from "../agents/chatAgent";
import { searchAgent } from "../agents/searchAgent";
import { codingAgent } from "../agents/codingAgent";
import { pdfAgent } from "../agents/pdfAgent";
import { pptAgent } from "../agents/pptAgent";
import { imageGenAgent } from "../agents/imageGenAgent";

export const workflow = new StateGraph(agentState);

workflow.addNode("router", router);
workflow.addNode("chat", chatAgent);
workflow.addNode("search", searchAgent);
workflow.addNode("coding", codingAgent);
workflow.addNode("pdf", pdfAgent);
workflow.addNode("ppt", pptAgent);
workflow.addNode("imageGen", imageGenAgent);

workflow.addEdge("__start__", "router");
workflow.addConditionalEdges("router", (state) => {
  switch (state.agent) {
    case "chat":
      return "chat";
    case "coding":
      return "coding";
    case "search":
      return "search";
    case "pdf":
      return "pdf";
    case "ppt":
      return "ppt";
    case "imageGen":
      return "imageGen";

    default:
      return "chat";
  }
}, {
    chat:"chat",
    search:"search",
    coding:"coding",
    ppt:"ppt",
    pdf:"pdf",
    imageGen:"imageGen",
});


workflow.addEdge("search", "chat");
workflow.addEdge("chat", "__end__");
workflow.addEdge("coding", "__end__");
workflow.addEdge("ppt", "__end__");
workflow.addEdge("pdf", "__end__");
workflow.addEdge("imageGen", "__end__");


