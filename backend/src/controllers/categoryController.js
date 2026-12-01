import { getCategoryService } from "../services/categoryService.js";

const getCategoryController = async (req, res, next) => {
  try {
    const categories = await getCategoryService();

    return res.status(200).json({
      statusCode: 200,
      success: true,
      data: categories,
      message: "Lấy danh sách danh mục thành công",
    });
  } catch (error) {
    next(error);
  }
};

export {
  getCategoryController,
};