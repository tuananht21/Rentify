
import categoryModel from "../models/categoryModel.js";
import ApiError from "../utils/ApiError.js";
import redis from "../configs/redis.js";

const getCategoryService = async () => {

  try {
    const cacheKey = "categories:all";
    const cachedData = await redis.get(cacheKey);
    if (cachedData) {
      return JSON.parse(cachedData);
    }
    
    const res = await categoryModel.find({isActive: true,}).lean();
    await redis.set("categories", JSON.stringify(res), "EX", 3600);

    return res;

  } catch (error) {

    throw new ApiError(500, error.message || "Không thể lấy danh sách danh mục");
  }
};


export {
  getCategoryService,
};