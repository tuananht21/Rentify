import express from "express";
import {
  createReportController,
  getMyReportsController,
  getReportDetailController,
  deleteReportController,
  updateReportStatusController,
} from "../../controllers/reportController.js";
import {
  createReportValidation,
  reportIdValidation,
  updateReportStatusValidation,
} from "../../validations/reportValidation.js";
import authMiddleware from "../../middlewares/authMiddleware.js";
import adminMiddleware from "../../middlewares/adminMiddleware.js";

const reportRouter = express.Router();

reportRouter.route("/")
  .post(authMiddleware, createReportValidation, createReportController)
  .get(authMiddleware, getMyReportsController);

reportRouter.route("/admin")
  .get(authMiddleware, adminMiddleware, getMyReportsController);

reportRouter.route("/admin/:reportId/status")
  .patch(authMiddleware, adminMiddleware, reportIdValidation, updateReportStatusValidation, updateReportStatusController);

reportRouter.route("/:reportId")
  .get(authMiddleware, reportIdValidation, getReportDetailController)
  .delete(authMiddleware, reportIdValidation, deleteReportController);

export default reportRouter;