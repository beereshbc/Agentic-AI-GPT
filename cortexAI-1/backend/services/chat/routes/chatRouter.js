import express from "express";
import {
  createConversation,
  getConversation,
  getMessage,
  saveMessage,
  updateConversation,
} from "../controllers/chatController.js";

const chatRouter = express.Router();

chatRouter.get("/create-conversation", createConversation);
chatRouter.get("/get-conversation", getConversation);
chatRouter.post("/update-conversation", updateConversation);
chatRouter.post("/save-messsage", saveMessage);
chatRouter.get("/get-message/:conversationId", getMessage);

export default chatRouter;
