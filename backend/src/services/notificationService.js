import notificationModel from "../models/notificationModel.js";
import ApiError from "../utils/ApiError.js";

export const createNotificationService = async (userId, data) => {
  const notification = await notificationModel.create({
    userId,
    title: data.title,
    content: data.content,
    type: data.type,
    referenceId: data.referenceId || null,
  });

  return notification;
};

export const getMyNotificationsService = async (userId, page = 1, limit = 10) => {
  const skip = (page - 1) * limit;

  const [notifications, total] = await Promise.all([
    notificationModel.find({ userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    notificationModel.countDocuments({ userId }),
  ]);

  return {
    notifications,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const getUnreadNotificationCountService = async (userId) => {
  const count = await notificationModel.countDocuments({
    userId,
    isRead: false,
  });

  return count;
};

export const markNotificationAsReadService = async (notificationId, userId) => {
  const notification = await notificationModel.findOneAndUpdate(
    { _id: notificationId, userId },
    { isRead: true },
    { new: true }
  );

  if (!notification) {
    throw new ApiError(404, "Notification not found");
  }

  return notification;
};

export const markAllNotificationsAsReadService = async (userId) => {
  const result = await notificationModel.updateMany(
    { userId, isRead: false },
    { isRead: true }
  );

  return {
    modifiedCount: result.modifiedCount,
  };
};

export const deleteNotificationService = async (notificationId, userId) => {
  const notification = await notificationModel.findOneAndDelete({
    _id: notificationId,
    userId,
  });

  if (!notification) {
    throw new ApiError(404, "Notification not found");
  }

  return notification;
};

export const deleteAllNotificationsService = async (userId) => {
  const result = await notificationModel.deleteMany({ userId });

  return {
    deletedCount: result.deletedCount,
  };
};