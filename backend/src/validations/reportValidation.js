import Joi from "joi";
import ApiError from "../utils/ApiError.js";

export const createReportValidation = async (req, res, next) => {
  try {
    const schema = Joi.object({
      roomId: Joi.string().hex().length(24).allow(null, "").optional().messages({
        "string.hex": "ID phòng không hợp lệ.",
        "string.length": "ID phòng phải có 24 ký tự.",
      }),
      reason: Joi.string().valid("fake", "scam", "spam", "other").required().messages({
        "any.only": "Lý do báo cáo không hợp lệ.",
        "any.required": "Vui lòng chọn lý do báo cáo.",
      }),
      description: Joi.string().trim().max(1000).allow("").optional().messages({
        "string.max": "Mô tả không được vượt quá 1000 ký tự.",
      }),
    });

    const { error } = schema.validate(req.body, { abortEarly: false });

    if (error) {
      throw new ApiError(400, error.details.map((item) => item.message).join(", "));
    }

    next();
  } catch (error) {
    next(error);
  }
};

export const reportIdValidation = async (req, res, next) => {
  try {
    const schema = Joi.object({
      reportId: Joi.string().hex().length(24).required().messages({
        "string.hex": "ID báo cáo không hợp lệ.",
        "string.length": "ID báo cáo phải có 24 ký tự.",
        "any.required": "ID báo cáo là bắt buộc.",
      }),
    });

    const { error } = schema.validate(req.params, { abortEarly: false });

    if (error) {
      throw new ApiError(400, error.details.map((item) => item.message).join(", "));
    }

    next();
  } catch (error) {
    next(error);
  }
};

export const updateReportStatusValidation = async (req, res, next) => {
  try {
    const schema = Joi.object({
      status: Joi.string().valid("reviewing", "resolved", "rejected").required().messages({
        "any.only": "Trạng thái báo cáo không hợp lệ.",
        "any.required": "Vui lòng chọn trạng thái báo cáo.",
      }),
    });

    const { error } = schema.validate(req.body, { abortEarly: false });

    if (error) {
      throw new ApiError(400, error.details.map((item) => item.message).join(", "));
    }

    next();
  } catch (error) {
    next(error);
  }
};