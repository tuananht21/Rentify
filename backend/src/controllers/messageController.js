import {
  sendMessageService,
  getMessagesService,
  markMessageAsReadService,
  markAllMessagesAsReadService,
  editMessageService,
  recallMessageService,
} from "../services/messageService.js";

export const sendMessageController = async (req, res, next) => {
  try {
    const message = await sendMessageService(req.params.chatId, req.user.id, req.body);

    return res.status(201).json({
      success: true,
      message: "Gửi tin nhắn thành công",
      data: message,
    });
  } catch (error) {
    next(error);
  }
};

export const getMessagesController = async (req, res, next) => {
  try {
    const result = await getMessagesService(req.params.chatId, req.user.id, req.query);

    return res.status(200).json({
      success: true,
      message: "Lấy danh sách tin nhắn thành công",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const markMessageAsReadController = async (req, res, next) => {
  try {
    const message = await markMessageAsReadService(req.params.id, req.user.id);

    return res.status(200).json({
      success: true,
      message: "Đánh dấu tin nhắn đã đọc thành công",
      data: message,
    });
  } catch (error) {
    next(error);
  }
};

export const markAllMessagesAsReadController = async (req, res, next) => {
  try {
    await markAllMessagesAsReadService(req.params.chatId, req.user.id);

    return res.status(200).json({
      success: true,
      message: "Đánh dấu tất cả tin nhắn đã đọc thành công",
    });
  } catch (error) {
    next(error);
  }
};

export const editMessageController = async (req, res, next) => {
  try {
    const message = await editMessageService(req.params.id, req.user.id, req.body.content);

    return res.status(200).json({
      success: true,
      message: "Chỉnh sửa tin nhắn thành công",
      data: message,
    });
  } catch (error) {
    next(error);
  }
};

export const recallMessageController = async (req, res, next) => {
  try {
    const message = await recallMessageService(req.params.id, req.user.id);

    return res.status(200).json({
      success: true,
      message: "Thu hồi tin nhắn thành công",
      data: message,
    });
  } catch (error) {
    next(error);
  }
};