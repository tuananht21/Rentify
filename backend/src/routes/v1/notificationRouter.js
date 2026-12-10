import express from "express";
import {
  getMyNotificationsController,
  getUnreadNotificationCountController,
  markNotificationAsReadController,
  markAllNotificationsAsReadController,
  deleteNotificationController,
  deleteAllNotificationsController,
} from "../../controllers/notificationController.js";
import { notificationIdValidation } from "../../validations/notificationValidation.js";
import authMiddleware from "../../middlewares/authMiddleware.js";

const notificationRouter = express.Router();

notificationRouter.route("/")
  .get(authMiddleware, getMyNotificationsController)
  .delete(authMiddleware, deleteAllNotificationsController);

notificationRouter.route("/unread-count")
  .get(authMiddleware, getUnreadNotificationCountController);

notificationRouter.route("/read-all")
  .patch(authMiddleware, markAllNotificationsAsReadController);

notificationRouter.route("/:notificationId/read")
  .patch(authMiddleware, notificationIdValidation, markNotificationAsReadController);

notificationRouter.route("/:notificationId")
  .delete(authMiddleware, notificationIdValidation, deleteNotificationController);

export default notificationRouter;