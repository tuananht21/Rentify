import express from "express";
import {
  addFavoriteController,
  removeFavoriteController,
  getMyFavoritesController,
  checkFavoriteController,
} from "../../controllers/favoriteController.js";
import {
  favoriteValidation,
  favoriteRoomIdValidation,
} from "../../validations/favoriteValidation.js";
import authMiddleware from "../../middlewares/authMiddleware.js";

const favoriteRouter = express.Router();

favoriteRouter.route("/")
  .post(authMiddleware, favoriteValidation, addFavoriteController)
  .get(authMiddleware, getMyFavoritesController);

favoriteRouter.route("/:roomId")
  .delete(authMiddleware, favoriteRoomIdValidation, removeFavoriteController)
  .get(authMiddleware, favoriteRoomIdValidation, checkFavoriteController);

export default favoriteRouter;