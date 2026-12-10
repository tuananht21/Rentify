import mongoose from "mongoose";
import reviewMigration from "../databases/migrations/reviewMigration.js";

const reviewSchema = new mongoose.Schema(reviewMigration, {
  timestamps: true,
  versionKey: false,
});

// mỗi người chỉ được đánh giá 1 lần, tránh trùng lặp
reviewSchema.index({ userId: 1, roomId: 1 }, { unique: true });

const reviewModel = mongoose.model("reviews", reviewSchema);

export default reviewModel;
