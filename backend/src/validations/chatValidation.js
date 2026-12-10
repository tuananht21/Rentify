import Joi from "joi";
import ApiError from "../utils/ApiError.js";

const startChatValidation = async (req, res, next) => {
  try {
    const schema = Joi.object({
      receiverId: Joi.string().hex().length(24).required().messages({
        "string.base": `receiverId phải là một chuỗi văn bản.`,
        "string.empty": `receiverId không được để trống.`,
        "string.hex": `receiverId không hợp lệ.`,
        "string.length": `receiverId không hợp lệ.`,
        "any.required": `receiverId là trường bắt buộc.`,
      }),
      roomId: Joi.string().hex().length(24).allow(null).optional().messages({
        "string.base": `roomId phải là một chuỗi văn bản.`,
        "string.hex": `roomId không hợp lệ.`,
        "string.length": `roomId không hợp lệ.`,
      }),
    });
    await schema.validateAsync(req.body, { abortEarly: false });
    next();
  } catch (error) {
    const errorMessage = error.details ? error.details.map(detail => detail.message).join(', ') : error.message;
    next(new ApiError(400, errorMessage));
  }
};

const chatIdValidation = async (req, res, next) => {
  try {
    const schema = Joi.object({
      id: Joi.string().hex().length(24).required().messages({
        "string.base": `id phải là một chuỗi văn bản.`,
        "string.empty": `id không được để trống.`,
        "string.hex": `id không hợp lệ.`,
        "string.length": `id không hợp lệ.`,
        "any.required": `id là trường bắt buộc.`,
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
  startChatValidation,
  chatIdValidation
};