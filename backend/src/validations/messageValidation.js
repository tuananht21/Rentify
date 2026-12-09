import Joi from "joi";
import ApiError from "../utils/ApiError.js";

const sendMessageValidation = async (req, res, next) => {

  try {

    const schema = Joi.object({
      content: Joi.string().allow("").trim().strict().default("").messages({
        "string.base": `content phải là một chuỗi văn bản.`,
      }),
      images: Joi.array().items(
        Joi.string().uri().messages({
          "string.base": `images phải là một chuỗi văn bản.`,
          "string.uri": `Đường dẫn hình ảnh không hợp lệ.`,
        })
      ).default([]).messages({
        "array.base": `images phải là một danh sách hình ảnh.`,
      }),
    }).custom((value, helpers) => {
      if (!value.content && !value.images.length) return helpers.error("any.empty");
      return value;
    }).messages({
      "any.empty": `Nội dung hoặc hình ảnh tin nhắn không được để trống.`,
    });

    req.body = await schema.validateAsync(req.body, { abortEarly: false });
    next();
  } catch (error) {
    const errorMessage = error.details ? error.details.map(detail => detail.message).join(', ') : error.message;
    next(new ApiError(400, errorMessage));
  }

};

const updateMessageValidation = async (req, res, next) => {

  try {

    const schema = Joi.object({
      content: Joi.string().required().trim().strict().messages({
        "string.base": `content phải là một chuỗi văn bản.`,
        "string.empty": `content không được để trống.`,
        "any.required": `content là trường bắt buộc.`,
      }),
    });

    req.body = await schema.validateAsync(req.body, { abortEarly: false });
    next();
  } catch (error) {
    const errorMessage = error.details ? error.details.map(detail => detail.message).join(', ') : error.message;
    next(new ApiError(400, errorMessage));
  }

};

export {
  sendMessageValidation,
  updateMessageValidation
}