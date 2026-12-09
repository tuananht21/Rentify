import Joi from "joi";
import ApiError from "../utils/ApiError.js";

const createBookingValidation = async (req, res, next) => {
  try {
    const schema = Joi.object({
      roomId: Joi.string().hex().length(24).required().messages({
        "string.base": `roomId phải là một chuỗi văn bản.`,
        "string.empty": `roomId không được để trống.`,
        "string.hex": `roomId không hợp lệ.`,
        "string.length": `roomId phải có 24 ký tự.`,
        "any.required": `roomId là trường bắt buộc.`,
      }),
      bookingDate: Joi.date().iso().greater("now").required().messages({
        "date.base": `bookingDate không hợp lệ.`,
        "date.format": `bookingDate phải đúng định dạng ngày ISO.`,
        "date.greater": `Ngày đặt lịch phải lớn hơn ngày hiện tại.`,
        "any.required": `bookingDate là trường bắt buộc.`,
      }),
      bookingTime: Joi.string().pattern(/^([01]\d|2[0-3]):[0-5]\d$/).required().messages({
        "string.base": `bookingTime phải là một chuỗi văn bản.`,
        "string.empty": `bookingTime không được để trống.`,
        "string.pattern.base": `bookingTime phải có định dạng HH:mm.`,
        "any.required": `bookingTime là trường bắt buộc.`,
      }),
      note: Joi.string().trim().max(500).allow("").messages({
        "string.base": `note phải là một chuỗi văn bản.`,
        "string.max": `note không được quá {#limit} ký tự.`,
      }),
    });

    await schema.validateAsync(req.body, { abortEarly: false });
    next();
  } catch (error) {
    const errorMessage = error.details? error.details.map(detail => detail.message).join(", "): error.message;

    next(new ApiError(400, errorMessage));
  }
};

const getBookingsValidation = async (req, res, next) => {
  try {
    const schema = Joi.object({
      page: Joi.number().integer().min(1).messages({
        "number.base": `page phải là số.`,
        "number.integer": `page phải là số nguyên.`,
        "number.min": `page phải lớn hơn hoặc bằng 1.`,
      }),
      limit: Joi.number().integer().min(1).max(50).messages({
        "number.base": `limit phải là số.`,
        "number.integer": `limit phải là số nguyên.`,
        "number.min": `limit phải lớn hơn hoặc bằng 1.`,
        "number.max": `limit không được quá {#limit}.`,
      }),
      status: Joi.string().valid("pending", "confirmed", "cancelled", "completed", "rejected").messages({
        "any.only": `Trạng thái booking không hợp lệ.`,
      }),
    });

    await schema.validateAsync(req.query, { abortEarly: false });
    next();
  } catch (error) {
    const errorMessage = error.details? error.details.map(detail => detail.message).join(", "): error.message;

    next(new ApiError(400, errorMessage));
  }
};

const bookingIdValidation = async (req, res, next) => {
  try {
    const schema = Joi.object({
      id: Joi.string().hex().length(24).required().messages({
        "string.base": `id phải là một chuỗi văn bản.`,
        "string.empty": `id không được để trống.`,
        "string.hex": `id không hợp lệ.`,
        "string.length": `id phải có 24 ký tự.`,
        "any.required": `id là trường bắt buộc.`,
      }),
    });

    await schema.validateAsync(req.params, { abortEarly: false });
    next();
  } catch (error) {
    const errorMessage = error.details? error.details.map(detail => detail.message).join(", "): error.message;

    next(new ApiError(400, errorMessage));
  }
};

export {
  createBookingValidation,
  getBookingsValidation,
  bookingIdValidation,
};