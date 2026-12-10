import Joi from "joi";
import ApiError from "../utils/ApiError.js";

export const createReviewValidation = async (req, res, next) => {
  try {
    const schema = Joi.object({
      roomId: Joi.string().required().trim().strict().messages({
        "string.base": "Room ID phải là một chuỗi văn bản.",
        "string.empty": "Room ID không được để trống.",
        "any.required": "Room ID là bắt buộc.",
      }),

      rating: Joi.number().required().integer().min(1).max(5).messages({
        "number.base": "Rating phải là một số.",
        "number.empty": "Rating không được để trống.",
        "number.integer": "Rating phải là số nguyên.",
        "number.min": "Rating phải từ 1 đến 5.",
        "number.max": "Rating phải từ 1 đến 5.",
        "any.required": "Rating là bắt buộc.",
      }),

      comment: Joi.string().allow("").max(1000).messages({
        "string.base": "Comment phải là một chuỗi văn bản.",
        "string.max": "Comment không được vượt quá 1000 ký tự.",
      }),
    });

    const { error } = schema.validate(req.body);

    if (error) {
      throw new ApiError(400, error.details[0].message);
    }

    next();
  } catch (error) {
    next(error);
  }
};

export const updateReviewValidation = async (req, res, next) => {
  try {
    const schema = Joi.object({
      rating: Joi.number().integer().min(1).max(5).messages({
        "number.base": "Rating phải là một số.",
        "number.integer": "Rating phải là số nguyên.",
        "number.min": "Rating phải từ 1 đến 5.",
        "number.max": "Rating phải từ 1 đến 5.",
      }),

      comment: Joi.string().allow("").max(1000).messages({
        "string.base": "Comment phải là một chuỗi văn bản.",
        "string.max": "Comment không được vượt quá 1000 ký tự.",
      }),
    }).min(1);

    const { error } = schema.validate(req.body);

    if (error) {
      throw new ApiError(400, error.details[0].message);
    }

    next();
  } catch (error) {
    next(error);
  }
};

export const reviewIdValidation = async (req, res, next) => {
  try {
    const schema = Joi.object({
      reviewId: Joi.string().required().hex().length(24).messages({
        "string.base": "Review ID phải là một chuỗi văn bản.",
        "string.empty": "Review ID không được để trống.",
        "string.hex": "Review ID không hợp lệ.",
        "string.length": "Review ID phải có 24 ký tự.",
        "any.required": "Review ID là bắt buộc.",
      }),
    });

    const { error } = schema.validate(req.params);

    if (error) {
      throw new ApiError(400, error.details[0].message);
    }

    next();
  } catch (error) {
    next(error);
  }
};

export const roomIdValidation = async (req, res, next) => {
  try {
    const schema = Joi.object({
      roomId: Joi.string().required().hex().length(24).messages({
        "string.base": "Room ID phải là một chuỗi văn bản.",
        "string.empty": "Room ID không được để trống.",
        "string.hex": "Room ID không hợp lệ.",
        "string.length": "Room ID phải có 24 ký tự.",
        "any.required": "Room ID là bắt buộc.",
      }),
    });

    const { error } = schema.validate(req.params);

    if (error) {
      throw new ApiError(400, error.details[0].message);
    }

    next();
  } catch (error) {
    next(error);
  }
};