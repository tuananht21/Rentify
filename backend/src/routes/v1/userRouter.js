import express from "express";
import authMiddleware from "../../middlewares/authMiddleware.js";
import uploadImage from "../../middlewares/uploadImageMiddleware.js";
import { updateProfileValidation } from "../../validations/userValidation.js";
import { updateProfileController } from "../../controllers/userController.js";

const userRouter = express.Router();

userRouter.route("/profile")
  .patch(authMiddleware, uploadImage.single("avatar"), updateProfileValidation, updateProfileController);

export default userRouter;