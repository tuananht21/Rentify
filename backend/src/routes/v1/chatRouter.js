import express from "express";
import {
  startChatController,
  getMyChatsController,
  getChatDetailController,
} from "../../controllers/chatController.js";
import authMiddleware from "../../middlewares/authMiddleware.js";

const chatRouter = express.Router();

chatRouter.route("/")
  .post(authMiddleware, startChatController)
  .get(authMiddleware, getMyChatsController);

chatRouter.route("/:id")
  .get(authMiddleware, getChatDetailController);

export default chatRouter;
