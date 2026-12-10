import Joi from "joi";
import ApiError from "../utils/ApiError.js";

const notificationIdValidation = async (req, res, next) => {
  try {
    const schema = Joi.object({
      notificationId: Joi.string().hex().length(24).required().messages({
        "string.base": "notificationId phải là một chuỗi văn bản.",
        "string.empty": "notificationId không được để trống.",
        "string.hex": "notificationId không hợp lệ.",
        "string.length": "notificationId phải có 24 ký tự.",
        "any.required": "notificationId là trường bắt buộc.",
      }),
    });

    await schema.validateAsync(req.params, { abortEarly: false });
    next();
  } catch (error) {
    const errorMessage = error.details ? error.details.map(detail => detail.message).join(", ") : error.message;
    next(new ApiError(400, errorMessage));
  }
};

export {
  notificationIdValidation,
};