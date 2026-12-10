import express from "express";
import {
  createReviewController,
  getRoomReviewsController,
  getMyReviewsController,
  updateReviewController,
  deleteReviewController,
} from "../../controllers/reviewController.js";
import {
  createReviewValidation,
  updateReviewValidation,
  reviewIdValidation,
  roomIdValidation,
} from "../../validations/reviewValidation.js";
import authMiddleware from "../../middlewares/authMiddleware.js";

const reviewRouter = express.Router();

reviewRouter.route("/")
  .post(authMiddleware, createReviewValidation, createReviewController);

reviewRouter.route("/me")
  .get(authMiddleware, getMyReviewsController);

reviewRouter.route("/room/:roomId")
  .get(roomIdValidation, getRoomReviewsController);

reviewRouter.route("/:reviewId")
  .patch(authMiddleware, reviewIdValidation, updateReviewValidation, updateReviewController)
  .delete(authMiddleware, reviewIdValidation, deleteReviewController);

export default reviewRouter;