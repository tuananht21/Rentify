import express from "express";
import {
  sendMessageController,
  getMessagesController,
  markMessageAsReadController,
  markAllMessagesAsReadController,
  editMessageController,
  recallMessageController,
} from "../../controllers/messageController.js";
import {
  sendMessageValidation,
  updateMessageValidation,
} from "../../validations/messageValidation.js";
import authMiddleware from "../../middlewares/authMiddleware.js";

const messageRouter = express.Router();

messageRouter.route("/chats/:chatId/messages")
  .post(authMiddleware, sendMessageValidation, sendMessageController)
  .get(authMiddleware, getMessagesController);

messageRouter.route("/chats/:chatId/messages/read-all")
  .patch(authMiddleware, markAllMessagesAsReadController);

messageRouter.route("/messages/:id/read")
  .patch(authMiddleware, markMessageAsReadController);

messageRouter.route("/messages/:id")
  .patch(authMiddleware, updateMessageValidation, editMessageController)
  .delete(authMiddleware, recallMessageController);

export default messageRouter;