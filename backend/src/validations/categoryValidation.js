import Joi from "joi";
import ApiError from "../utils/ApiError.js";

const createCategoryValidation = async (req, res, next) => {
  try {
    const schema = Joi.object({
      name: Joi.string().min(3).max(50).required().trim().strict().messages({
        "string.base": "name phải là một chuỗi văn bản.",
        "string.empty": "name không được để trống.",
        "any.required": "name là trường bắt buộc.",
        "string.min": "name phải có ít nhất {#limit} ký tự.",
        "string.max": "name không được quá {#limit} ký tự.",
      }),
      slug: Joi.string().required().trim().strict().messages({
        "string.base": "slug phải là một chuỗi văn bản.",
        "string.empty": "slug không được để trống.",
        "any.required": "slug là trường bắt buộc.",
      }),
      description: Joi.string().allow("").trim().strict().messages({
        "string.base": "description phải là một chuỗi văn bản.",
      }),
      parentId: Joi.string().pattern(/^[0-9a-fA-F]{24}$/).allow(null).messages({
        "string.base": "parentId phải là một chuỗi.",
        "string.pattern.base": "parentId không hợp lệ.",
      }),
      isActive: Joi.boolean().strict().messages({
        "boolean.base": "isActive phải là kiểu boolean.",
      }),
    });
    await schema.validateAsync(req.body, { abortEarly: false });
    next();
  } catch (error) {
    const errorMessage = error.details ? error.details.map(detail => detail.message).join(", ") : error.message;
    next(new ApiError(400, errorMessage));
  }
};

const updateCategoryValidation = async (req, res, next) => {
  try {
    const schema = Joi.object({
      name: Joi.string().min(3).max(50).trim().strict().messages({
        "string.base": "name phải là một chuỗi văn bản.",
        "string.empty": "name không được để trống.",
        "string.min": "name phải có ít nhất {#limit} ký tự.",
        "string.max": "name không được quá {#limit} ký tự.",
      }),
      slug: Joi.string().trim().strict().messages({
        "string.base": "slug phải là một chuỗi văn bản.",
        "string.empty": "slug không được để trống.",
      }),
      description: Joi.string().allow("").trim().strict().messages({
        "string.base": "description phải là một chuỗi văn bản.",
      }),
      parentId: Joi.string().pattern(/^[0-9a-fA-F]{24}$/).allow(null).messages({
        "string.base": "parentId phải là một chuỗi.",
        "string.pattern.base": "parentId không hợp lệ.",
      }),
      isActive: Joi.boolean().strict().messages({
        "boolean.base": "isActive phải là kiểu boolean.",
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
  createCategoryValidation,
  updateCategoryValidation,
};
