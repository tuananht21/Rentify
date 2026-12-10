import favoriteModel from "../models/favoriteModel.js";
import roomModel from "../models/roomModel.js";
import ApiError from "../utils/ApiError.js";

export const addFavoriteService = async (userId, roomId) => {
  const room = await roomModel.findById(roomId);

  if (!room) {
    throw new ApiError(404, "Room not found");
  }

  const favorite = await favoriteModel.findOne({ userId, roomId });

  if (favorite) {
    throw new ApiError(409, "Room already added to favorites");
  }

  return await favoriteModel.create({ userId, roomId });
};

export const removeFavoriteService = async (userId, roomId) => {
  const favorite = await favoriteModel.findOneAndDelete({ userId, roomId });

  if (!favorite) {
    throw new ApiError(404, "Favorite not found");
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
  const favorite = await favoriteModel.exists({ userId, roomId });

  return {
    isFavorite: !!favorite,
  };
};