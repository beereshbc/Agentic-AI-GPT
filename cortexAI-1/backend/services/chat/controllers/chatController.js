import ConversationModel from "../models/conversationModel.js";
import MessageModel from "../models/messageModel.js";

export const createConversation = async (req, res) => {
  try {
    const userId = req.headers["x-user-id"];
    console.log("userId", userId);
    const conversation = await ConversationModel.create({
      userId: userId,
    });

    return res.status(200).json(conversation);
  } catch (error) {
    return res
      .status(500)
      .json({ message: `Error in Conversation Create ${error.message}` });
  }
};

export const getConversation = async (req, res) => {
  try {
    const userId = req.headers["x-user-id"];
    const conversation = await ConversationModel.find({
      userId: userId,
    }).sort({ updatedAt: -1 });

    return res.status(200).json(conversation);
  } catch (error) {
    return res
      .status(500)
      .json({ message: `Error in Conversation retrivel ${error.message}` });
  }
};


export const updateConversation = async (req, res) => {
  try {
    const {id, title} = req.body;
   
    const conversation = await ConversationModel.findByIdAndUpdate(id, title);

    return res.status(200).json(conversation);
  } catch (error) {
    return res
      .status(500)
      .json({ message: `Error in Conversation Title Update ${error.message}` });
  }
};

export const saveMessage = async (req, res) => {
  try {
    const { conversationId, role, content } = req.body;

    const message = await MessageModel.create({
      conversationId,
      role,
      content,
    });
    return res.status(200).json(message);
  } catch (error) {
    return res
      .status(500)
      .json({ message: `Error in While Message save ${error.message}` });
  }
};


export const getMessage = async (req, res) => {
  try {
const {conversationId} = req.params.conversationId
    const message = await MessageModel.find({
      conversationId
    }).sort({createdAt:-1});
    return res.status(200).json(message);
  } catch (error) {
    return res
      .status(500)
      .json({ message: `Error in While Message Retrivel ${error.message}` });
  }
};

