import {
  getRoomService,
  createRoomService,
  updateRoomService,
  deleteRoomService,
} from "../services/roomService.js";

import ApiError from "../utils/ApiError.js";

const getRoomController = async (req, res, next) => {
  try {
    const rooms = await getRoomService(req.query);

    return res.status(200).json({
      statusCode: 200,
      success: true,
      data: rooms,
      message: "Lấy danh sách phòng trọ thành công",
    });
  } catch (error) {
    next(error);
  }
};

const createRoomController = async (req, res, next) => {
  try {
    const room = await createRoomService(req.body, req.user.id);

    return res.status(201).json({
      statusCode: 201,
      success: true,
      data: room,
      message: "Tạo phòng trọ thành công",
    });
  } catch (error) {
    next(error);
  }
};

const updateRoomController = async (req, res, next) => {
  try {
    const room = await updateRoomService(
      req.params.id,
      req.body,
      req.user.id
    );

    return res.status(200).json({
      statusCode: 200,
      success: true,
      data: room,
      message: "Cập nhật phòng trọ thành công",
    });
  } catch (error) {
    next(error);
  }
};

const deleteRoomController = async (req, res, next) => {
  try {
    const room = await deleteRoomService(req.params.id, req.user.id);

    return res.status(200).json({
      statusCode: 200,
      success: true,
      data: room,
      message: "Xóa phòng trọ thành công",
    });
  } catch (error) {
    next(error);
  }
};

export {
  getRoomController,
  createRoomController,
  updateRoomController,
  deleteRoomController,
};