
import redis from "../configs/redis.js";
import categoryModel from "../models/categoryModel.js";
import roomModel from "../models/roomModel.js";
import ApiError from "../utils/ApiError.js";

const getRoomService = async (query = {}) => {

  try {
    const { categoryId, address, search } = query;

    const filter = { status: "available" };

    if (categoryId) filter.categoryId = categoryId;
    if (address) filter.address = new RegExp(address, "i");
    if (search) filter.title = new RegExp(search, "i");

    const cacheKey = `rooms:${JSON.stringify(query)}`;
    const cachedRooms = await redis.get(cacheKey);

    if (cachedRooms) {
      return JSON.parse(cachedRooms);
    }

    const rooms = await roomModel.find(filter)
      .populate("categoryId", "name")
      .populate("ownerId", "userName")
      .sort({ createdAt: -1 })
      .lean();

    await redis.set(cacheKey, JSON.stringify(rooms), "EX", 3600);

    return rooms;
  } catch (error) {
    throw new ApiError(500, error.message || "Không thể lấy danh sách phòng trọ");
  }
};

const createRoomService = async (data, ownerId) => {
  try {
    const category = await categoryModel.findById(data.categoryId);

    if (!category) {
      throw new ApiError(404, "Danh mục không tồn tại");
    }

    const room = await roomModel.create({
      ...data,
      ownerId,
    });

    const keys = await redis.keys("rooms:*");
    if (keys.length > 0) await redis.del(...keys);

    return room;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, error.message || "Không thể tạo phòng trọ");
  }
};

const updateRoomService = async (id, data, ownerId) => {
  try {
    const room = await roomModel.findOne({
      _id: id,
      ownerId,
    });

    if (!room) {
      throw new ApiError(404, "Phòng trọ không tồn tại hoặc bạn không có quyền cập nhật");
    }

    if (data.categoryId) {
      const category = await categoryModel.findById(data.categoryId);

      if (!category) {
        throw new ApiError(404, "Danh mục không tồn tại");
      }
    }

    const updateData = { ...data };
    delete updateData.ownerId;

    const updatedRoom = await roomModel.findByIdAndUpdate(
      id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    )
      .populate("categoryId", "name")
      .populate("ownerId", "userName");

    const keys = await redis.keys("rooms:*");
    if (keys.length > 0) await redis.del(...keys);

    return updatedRoom;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, error.message || "Không thể cập nhật phòng trọ");
  }
};

const deleteRoomService = async (id, ownerId) => {
  try {
    const room = await roomModel.findOne({
      _id: id,
      ownerId,
    });

    if (!room) {
      throw new ApiError(404, "Phòng trọ không tồn tại hoặc bạn không có quyền xóa");
    }

    await roomModel.findByIdAndDelete(id);

    const keys = await redis.keys("rooms:*");
    if (keys.length > 0) await redis.del(...keys);

    return room;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, error.message || "Không thể xóa phòng trọ");
  }
};

export {
  getRoomService,
  createRoomService,
  updateRoomService,
  deleteRoomService,
};