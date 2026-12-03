import mongoose from "mongoose";
import bookingMigration from "../databases/migrations/bookingMigration.js";

const bookingSchema = new mongoose.Schema(bookingMigration, {
  timestamps: true,
  versionKey: false,
});

const bookingModel = mongoose.model("bookings", bookingSchema);

export default bookingModel;
