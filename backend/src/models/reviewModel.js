import mongoose from "mongoose";
import reviewMigration from "../databases/migrations/reviewMigration.js";

const reviewSchema = new mongoose.Schema(reviewMigration, {
  timestamps: true,
  versionKey: false,
});

const reviewModel = mongoose.model("reviews", reviewSchema);

export default reviewModel;
