import express from "express";
import {
  startChatController,
  getMyChatsController,
  getChatDetailController,
} from "../../controllers/chatController.js";
import {
  startChatValidation,
  chatIdValidation,
} from "../../validations/chatValidation.js";
import authMiddleware from "../../middlewares/authMiddleware.js";

const chatRouter = express.Router();

chatRouter.route("/")
  .post(authMiddleware, startChatValidation, startChatController)
  .get(authMiddleware, getMyChatsController);

chatRouter.route("/:id")
  .get(authMiddleware, chatIdValidation, getChatDetailController);

export default chatRouter;