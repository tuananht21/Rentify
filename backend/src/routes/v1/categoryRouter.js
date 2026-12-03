import express from "express";
import { getCategoryController } from "../../controllers/categoryController.js";

const categoryRouter = express.Router();

categoryRouter.route("/")
  .get(getCategoryController);

export default categoryRouter;