import mongoose from "mongoose";
import reviewModel from "../models/reviewModel.js";
import roomModel from "../models/roomModel.js";
import bookingModel from "../models/bookingModel.js";
import ApiError from "../utils/ApiError.js";

export const createReviewService = async (userId, data) => {
  const { roomId, rating, comment } = data;

  if (!mongoose.Types.ObjectId.isValid(roomId)) {
    throw new ApiError(400, "Room ID không hợp lệ.");
  }

  const room = await roomModel.findById(roomId);

  if (!room) {
    throw new ApiError(404, "Không tìm thấy phòng.");
  }

  if (room.ownerId?.toString() === userId.toString()) {
    throw new ApiError(403, "Bạn không thể đánh giá phòng của chính mình.");
  }

  const booking = await bookingModel.findOne({
    renterId: userId,
    roomId,
    status: "completed",
  });

  if (!booking) {
    throw new ApiError(403, "Bạn chưa hoàn thành thuê phòng này.");
  }

  const existingReview = await reviewModel.findOne({
    userId,
    roomId,
  });

  if (existingReview) {
    throw new ApiError(409, "Bạn đã đánh giá phòng này.");
  }

  try {
    return await reviewModel.create({
      userId,
      roomId,
      rating,
      comment,
    });
  } catch (error) {
    if (error.code === 11000) {
      throw new ApiError(409, "Bạn đã đánh giá phòng này.");
    }

    throw error;
  }
};

export const getRoomReviewsService = async (roomId) => {
  if (!mongoose.Types.ObjectId.isValid(roomId)) {
    throw new ApiError(400, "Room ID không hợp lệ.");
  }

  const room = await roomModel.findById(roomId);

  if (!room) {
    throw new ApiError(404, "Không tìm thấy phòng.");
  }

  return await reviewModel.find({ roomId })
    .populate("userId", "userName")
    .sort({ createdAt: -1 });
};

export const getMyReviewsService = async (userId) => {
  return await reviewModel.find({ userId })
    .populate("roomId")
    .sort({ createdAt: -1 });
};

export const updateReviewService = async (reviewId, userId, data) => {
  if (!mongoose.Types.ObjectId.isValid(reviewId)) {
    throw new ApiError(400, "Review ID không hợp lệ.");
  }

  const review = await reviewModel.findOne({
    _id: reviewId,
    userId,
  });

  if (!review) {
    throw new ApiError(404, "Không tìm thấy đánh giá.");
  }

  review.rating = data.rating ?? review.rating;
  review.comment = data.comment ?? review.comment;

  await review.save();

  return review;
};

export const deleteReviewService = async (reviewId, userId) => {
  if (!mongoose.Types.ObjectId.isValid(reviewId)) {
    throw new ApiError(400, "Review ID không hợp lệ.");
  }

  const review = await reviewModel.findOneAndDelete({
    _id: reviewId,
    userId,
  });

  if (!review) {
    throw new ApiError(404, "Không tìm thấy đánh giá.");
  }

  return review;
};