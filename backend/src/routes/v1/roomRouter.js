import express from "express";
import {
  getRoomController,
  createRoomController,
  updateRoomController,
  deleteRoomController,
} from "../../controllers/roomController.js";

import authMiddleware from "../../middlewares/authMiddleware.js";
import { createRoomValidation, updateRoomValidation } from "../../validations/roomValidation.js";

const roomRouter = express.Router();

roomRouter.route("/")
  .get(getRoomController)
  .post(authMiddleware, createRoomValidation, createRoomController);

roomRouter.route("/:id")
  .put(authMiddleware, updateRoomValidation, updateRoomController)
  .delete(authMiddleware, deleteRoomController);

export default roomRouter;