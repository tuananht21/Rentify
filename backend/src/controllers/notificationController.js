import {
  getMyNotificationsService,
  getUnreadNotificationCountService,
  markNotificationAsReadService,
  markAllNotificationsAsReadService,
  deleteNotificationService,
  deleteAllNotificationsService,
} from "../services/notificationService.js";

export const getMyNotificationsController = async (req, res, next) => {
  try {
    const { page, limit } = req.query;

    const result = await getMyNotificationsService(
      req.user.id,
      parseInt(page) || 1,
      parseInt(limit) || 10,
    );

    return res.status(200).json({
      success: true,
      message: "Lấy danh sách thông báo thành công",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const getUnreadNotificationCountController = async (req, res, next) => {
  try {
    const count = await getUnreadNotificationCountService(req.user.id);

    return res.status(200).json({
      success: true,
      message: "Lấy số lượng thông báo chưa đọc thành công",
      data: { unreadCount: count },
    });
  } catch (error) {
    next(error);
  }
};

export const markNotificationAsReadController = async (req, res, next) => {
  try {
    const notification = await markNotificationAsReadService(
      req.params.notificationId,
      req.user.id,
    );

    return res.status(200).json({
      success: true,
      message: "Đánh dấu thông báo đã đọc thành công",
      data: notification,
    });
  } catch (error) {
    next(error);
  }
};

export const markAllNotificationsAsReadController = async (req, res, next) => {
  try {
    const result = await markAllNotificationsAsReadService(req.user.id);

    return res.status(200).json({
      success: true,
      message: "Đánh dấu tất cả thông báo đã đọc thành công",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteNotificationController = async (req, res, next) => {
  try {
    const notification = await deleteNotificationService(
      req.params.notificationId,
      req.user.id,
    );

    return res.status(200).json({
      success: true,
      message: "Xóa thông báo thành công",
      data: notification,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteAllNotificationsController = async (req, res, next) => {
  try {
    const result = await deleteAllNotificationsService(req.user.id);

    return res.status(200).json({
      success: true,
      message: "Xóa tất cả thông báo thành công",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
