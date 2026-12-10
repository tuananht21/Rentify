import express from "express";
import {
  getRoomController,
  createRoomController,
  updateRoomController,
  deleteRoomController,
} from "../../controllers/roomController.js";

import authMiddleware from "../../middlewares/authMiddleware.js";
import landlordMiddleware from "../../middlewares/landlordMiddleware.js";
import { createRoomValidation, updateRoomValidation } from "../../validations/roomValidation.js";

const roomRouter = express.Router();

roomRouter.route("/")
  .get(getRoomController)
  .post(authMiddleware, landlordMiddleware, createRoomValidation, createRoomController);

roomRouter.route("/:id")
  .put(authMiddleware, landlordMiddleware, updateRoomValidation, updateRoomController)
  .delete(authMiddleware, landlordMiddleware, deleteRoomController);

export default roomRouter;