import express from "express";
import {
  createReportController,
  getMyReportsController,
  getReportDetailController,
  deleteReportController,
} from "../../controllers/reportController.js";
import {
  createReportValidation,
  reportIdValidation,
} from "../../validations/reportValidation.js";
import authMiddleware from "../../middlewares/authMiddleware.js";

const reportRouter = express.Router();

reportRouter.route("/")
  .post(authMiddleware, createReportValidation, createReportController)
  .get(authMiddleware, getMyReportsController);

reportRouter.route("/:reportId")
  .get(authMiddleware, reportIdValidation, getReportDetailController)
  .delete(authMiddleware, reportIdValidation, deleteReportController);

export default reportRouter;