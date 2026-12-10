
import Joi from "joi";
import ApiError from "../utils/ApiError.js";

const updateProfileValidation = async (req, res, next) => {
  try {
    if (Object.keys(req.body).length === 0 && !req.file) throw new ApiError(400, "Vui lòng cung cấp thông tin cần cập nhật!");

    const schema = Joi.object({
      userName: Joi.string().min(3).max(50).trim().strict().messages({
        "string.base": "userName phải là một chuỗi văn bản.",
        "string.min": "userName phải có ít nhất {#limit} ký tự.",
        "string.max": "userName không được quá {#limit} ký tự.",
      }),
      phone: Joi.string().pattern(/^[0-9]{10}$/).messages({
        "string.base": "phone phải là một chuỗi văn bản.",
        "string.pattern.base": "phone phải có đúng 10 chữ số.",
      }),
    });

    await schema.validateAsync(req.body, { abortEarly: false });
    next();
  } catch (error) {
    if (error instanceof ApiError) return next(error);
    const errorMessage = error.details ? error.details.map(detail => detail.message).join(", ") : error.message;
    next(new ApiError(400, errorMessage));
  }
};

export {
  updateProfileValidation,
};
//