import {
  startChatService,
  getMyChatsService,
  getChatDetailService,
} from "../services/chatService.js";

export const startChatController = async (req, res, next) => {
  try {
    const chat = await startChatService(req.user.id, req.body.receiverId, req.body.roomId);

    res.status(201).json({
      success: true,
      message: "Bắt đầu cuộc trò chuyện thành công",
      data: chat,
    });
  } catch (error) {
    next(error);
  }
};

export const getMyChatsController = async (req, res, next) => {
  try {
    const chats = await getMyChatsService(req.user.id);

    res.status(200).json({
      success: true,
      message: "Lấy danh sách cuộc trò chuyện thành công",
      data: chats,
    });
  } catch (error) {
    next(error);
  }
};

export const getChatDetailController = async (req, res, next) => {
  try {
    const chat = await getChatDetailService(req.user.id, req.params.id);

    res.status(200).json({
      success: true,
      message: "Lấy chi tiết cuộc trò chuyện thành công",
      data: chat,
    });
  } catch (error) {
    next(error);
  }
};
