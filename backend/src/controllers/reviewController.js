import {
  createReviewService,
  getRoomReviewsService,
  getMyReviewsService,
  updateReviewService,
  deleteReviewService,
} from "../services/reviewService.js";

export const createReviewController = async (req, res, next) => {
  try {
    const review = await createReviewService(req.user.id, req.body);

    res.status(201).json({
      success: true,
      message: "Tạo đánh giá thành công.",
      data: review,
    });
  } catch (error) {
    next(error);
  }
};

export const getRoomReviewsController = async (req, res, next) => {
  try {
    const reviews = await getRoomReviewsService(req.params.roomId);

    res.status(200).json({
      success: true,
      message: "Lấy danh sách đánh giá thành công.",
      data: reviews,
    });
  } catch (error) {
    next(error);
  }
};

export const getMyReviewsController = async (req, res, next) => {
  try {
    const reviews = await getMyReviewsService(req.user.id);

    res.status(200).json({
      success: true,
      message: "Lấy danh sách đánh giá của bạn thành công.",
      data: reviews,
    });
  } catch (error) {
    next(error);
  }
};

export const updateReviewController = async (req, res, next) => {
  try {
    const review = await updateReviewService(
      req.params.reviewId,
      req.user.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Cập nhật đánh giá thành công.",
      data: review,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteReviewController = async (req, res, next) => {
  try {
    await deleteReviewService(req.params.reviewId, req.user.id);

    res.status(200).json({
      success: true,
      message: "Xóa đánh giá thành công.",
    });
  } catch (error) {
    next(error);
  }
};