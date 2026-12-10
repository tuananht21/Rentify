import mongoose from "mongoose";
import favoriteModel from "../models/favoriteModel.js";
import roomModel from "../models/roomModel.js";
import ApiError from "../utils/ApiError.js";

export const addFavoriteService = async (userId, roomId) => {
  if (!mongoose.Types.ObjectId.isValid(roomId)) {
    throw new ApiError(400, "Room ID không hợp lệ.");
  }

  const room = await roomModel.findById(roomId);

  if (!room) {
    throw new ApiError(404, "Không tìm thấy phòng.");
  }

  try {
    return await favoriteModel.create({ userId, roomId });
  } catch (error) {
    if (error.code === 11000) {
      throw new ApiError(409, "Phòng đã có trong danh sách yêu thích.");
    }

    throw error;
  }
};

export const removeFavoriteService = async (userId, roomId) => {
  if (!mongoose.Types.ObjectId.isValid(roomId)) {
    throw new ApiError(400, "Room ID không hợp lệ.");
  }

  const favorite = await favoriteModel.findOneAndDelete({
    userId,
    roomId,
  });

  if (!favorite) {
    throw new ApiError(404, "Không tìm thấy phòng trong danh sách yêu thích.");
  }

  return favorite;
};

export const getMyFavoritesService = async (userId) => {
  return await favoriteModel
    .find({ userId })
    .populate("roomId")
    .sort({ createdAt: -1 });
};

export const checkFavoriteService = async (userId, roomId) => {
  if (!mongoose.Types.ObjectId.isValid(roomId)) {
    throw new ApiError(400, "Room ID không hợp lệ.");
  }

  const favorite = await favoriteModel.exists({
    userId,
    roomId,
  });

  return {
    isFavorite: !!favorite,
  };
};