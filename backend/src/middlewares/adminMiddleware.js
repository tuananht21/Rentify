import ApiError from "../utils/ApiError.js";

const adminMiddleware = (req, res, next) => {

  if (!req.user) {
    return next(new ApiError(401, "Chưa xác thực người dùng."));
  }

  if (req.user.role?.toLowerCase() !== "admin") {
    return next(new ApiError(403, "Bạn không có quyền quản trị."));
  }

  return next();
};

export default adminMiddleware;
//