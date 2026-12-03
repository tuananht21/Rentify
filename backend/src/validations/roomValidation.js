import Joi from "joi";
import ApiError from "../utils/ApiError.js";

const createRoomValidation = async (req, res, next) => {
  try {
    const schema = Joi.object({
      title: Joi.string().min(5).max(150).required().trim().strict().messages({
        "string.base": "title phải là một chuỗi văn bản.",
        "string.empty": "title không được để trống.",
        "any.required": "title là trường bắt buộc.",
        "string.min": "title phải có ít nhất {#limit} ký tự.",
        "string.max": "title không được quá {#limit} ký tự.",
      }),
      description: Joi.string().max(2000).required().trim().strict().messages({
        "string.base": "description phải là một chuỗi văn bản.",
        "string.empty": "description không được để trống.",
        "any.required": "description là trường bắt buộc.",
        "string.max": "description không được quá {#limit} ký tự.",
      }),
      categoryId: Joi.string().pattern(/^[0-9a-fA-F]{24}$/).required().messages({
        "string.base": "categoryId phải là một chuỗi.",
        "string.empty": "categoryId không được để trống.",
        "any.required": "categoryId là trường bắt buộc.",
        "string.pattern.base": "categoryId không hợp lệ.",
      }),
      price: Joi.number().min(0).required().strict().messages({
        "number.base": "price phải là một số.",
        "any.required": "price là trường bắt buộc.",
        "number.min": "price không được nhỏ hơn {#limit}.",
      }),
      area: Joi.number().min(1).required().strict().messages({
        "number.base": "area phải là một số.",
        "any.required": "area là trường bắt buộc.",
        "number.min": "area phải lớn hơn 0.",
      }),
      address: Joi.string().required().trim().strict().messages({
        "string.base": "address phải là một chuỗi văn bản.",
        "string.empty": "address không được để trống.",
        "any.required": "address là trường bắt buộc.",
      }),
    });
    await schema.validateAsync(req.body, { abortEarly: false });
    next();
  } catch (error) {
    const errorMessage = error.details ? error.details.map(detail => detail.message).join(", ") : error.message;
    next(new ApiError(400, errorMessage));
  }
};

const updateRoomValidation = async (req, res, next) => {
  try {
    const schema = Joi.object({
      title: Joi.string().min(5).max(150).trim().strict().messages({
        "string.base": "title phải là một chuỗi văn bản.",
        "string.empty": "title không được để trống.",
        "string.min": "title phải có ít nhất {#limit} ký tự.",
        "string.max": "title không được quá {#limit} ký tự.",
      }),
      description: Joi.string().max(2000).trim().strict().messages({
        "string.base": "description phải là một chuỗi văn bản.",
        "string.empty": "description không được để trống.",
        "string.max": "description không được quá {#limit} ký tự.",
      }),
      categoryId: Joi.string().pattern(/^[0-9a-fA-F]{24}$/).messages({
        "string.base": "categoryId phải là một chuỗi.",
        "string.pattern.base": "categoryId không hợp lệ.",
      }),
      price: Joi.number().min(0).strict().messages({
        "number.base": "price phải là một số.",
        "number.min": "price không được nhỏ hơn {#limit}.",
      }),
      area: Joi.number().min(1).strict().messages({
        "number.base": "area phải là một số.",
        "number.min": "area phải lớn hơn 0.",
      }),
      address: Joi.string().trim().strict().messages({
        "string.base": "address phải là một chuỗi văn bản.",
        "string.empty": "address không được để trống.",
      }),
    }).min(1).messages({
      "object.min": "Vui lòng cung cấp ít nhất một trường cần cập nhật.",
    });
    await schema.validateAsync(req.body, { abortEarly: false });
    next();
  } catch (error) {
    const errorMessage = error.details ? error.details.map(detail => detail.message).join(", ") : error.message;
    next(new ApiError(400, errorMessage));
  }
};

export {
  createRoomValidation,
  updateRoomValidation,
};
