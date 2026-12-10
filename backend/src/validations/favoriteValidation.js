import Joi from "joi";
import ApiError from "../utils/ApiError.js";

const favoriteValidation = async (req, res, next) => {
  try {
    const schema = Joi.object({
      roomId: Joi.string().required().hex().length(24).messages({
        "string.base": `roomId phải là một chuỗi văn bản.`,
        "string.empty": `roomId không được để trống.`,
        "any.required": `roomId là trường bắt buộc.`,
        "string.hex": `roomId không hợp lệ.`,
        "string.length": `roomId phải có đúng {#limit} ký tự.`,
      }),
    });

    await schema.validateAsync(req.body, { abortEarly: false });
    next();
  } catch (error) {
    const errorMessage = error.details ? error.details.map(detail => detail.message).join(', ') : error.message;
    next(new ApiError(400, errorMessage));
  }
};

const favoriteRoomIdValidation = async (req, res, next) => {
  try {
    const schema = Joi.object({
      roomId: Joi.string().required().hex().length(24).messages({
        "string.base": `roomId phải là một chuỗi văn bản.`,
        "string.empty": `roomId không được để trống.`,
        "any.required": `roomId là trường bắt buộc.`,
        "string.hex": `roomId không hợp lệ.`,
        "string.length": `roomId phải có đúng {#limit} ký tự.`,
      }),
    });

    await schema.validateAsync(req.params, { abortEarly: false });
    next();
  } catch (error) {
    const errorMessage = error.details ? error.details.map(detail => detail.message).join(', ') : error.message;
    next(new ApiError(400, errorMessage));
  }
};

export {
  favoriteValidation,
  favoriteRoomIdValidation
};