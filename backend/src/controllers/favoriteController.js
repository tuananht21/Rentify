import {
  addFavoriteService,
  removeFavoriteService,
  getMyFavoritesService,
  checkFavoriteService,
} from "../services/favoriteService.js";

export const addFavoriteController = async (req, res, next) => {
  try {
    const favorite = await addFavoriteService(req.user.id, req.body.roomId);

    res.status(201).json({
      success: true,
      message: "Thêm phòng vào danh sách yêu thích thành công.",
      data: favorite,
    });
  } catch (error) {
    next(error);
  }
};

export const removeFavoriteController = async (req, res, next) => {
  try {
    const favorite = await removeFavoriteService(req.user.id, req.params.roomId);

    res.status(200).json({
      success: true,
      message: "Xóa phòng khỏi danh sách yêu thích thành công.",
      data: favorite,
    });
  } catch (error) {
    next(error);
  }
};

export const getMyFavoritesController = async (req, res, next) => {
  try {
    const favorites = await getMyFavoritesService(req.user.id);

    res.status(200).json({
      success: true,
      message: "Lấy danh sách phòng yêu thích thành công.",
      data: favorites,
    });
  } catch (error) {
    next(error);
  }
};

export const checkFavoriteController = async (req, res, next) => {
  try {
    const favorite = await checkFavoriteService(req.user.id, req.params.roomId);

    res.status(200).json({
      success: true,
      message: "Kiểm tra trạng thái yêu thích thành công.",
      data: favorite,
    });
  } catch (error) {
    next(error);
  }
};