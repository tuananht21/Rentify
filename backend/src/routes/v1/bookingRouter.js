import express from "express";
import {
  createBookingController,
  getMyBookingsController,
  getBookingDetailController,
  cancelBookingController,
  getLandlordBookingsController,
  getLandlordBookingDetailController,
  confirmBookingController,
  rejectBookingController,
  completeBookingController,
} from "../../controllers/bookingController.js";

import authMiddleware from "../../middlewares/authMiddleware.js";
import {
  createBookingValidation,
  getBookingsValidation,
  bookingIdValidation,
} from "../../validations/bookingValidation.js";

const bookingRouter = express.Router();

bookingRouter.route("/")
  .post(authMiddleware, createBookingValidation, createBookingController);

bookingRouter.route("/me")
  .get(authMiddleware, getBookingsValidation, getMyBookingsController);

bookingRouter.route("/:id")
  .get(authMiddleware, bookingIdValidation, getBookingDetailController);

bookingRouter.route("/:id/cancel")
  .patch(authMiddleware, bookingIdValidation, cancelBookingController);

bookingRouter.route("/landlord/me")
  .get(authMiddleware, getBookingsValidation, getLandlordBookingsController);

bookingRouter.route("/landlord/:id")
  .get(authMiddleware, bookingIdValidation, getLandlordBookingDetailController);

bookingRouter.route("/landlord/:id/confirm")
  .patch(authMiddleware, bookingIdValidation, confirmBookingController);

bookingRouter.route("/landlord/:id/reject")
  .patch(authMiddleware, bookingIdValidation, rejectBookingController);

bookingRouter.route("/landlord/:id/complete")
  .patch(authMiddleware, bookingIdValidation, completeBookingController);

export default bookingRouter;