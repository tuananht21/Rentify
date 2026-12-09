import {
  createBookingService,
  getMyBookingsService,
  getBookingDetailService,
  cancelBookingService,
  getLandlordBookingsService,
  getLandlordBookingDetailService,
  confirmBookingService,
  rejectBookingService,
  completeBookingService,
} from "../services/bookingService.js";

export const createBookingController = async (req, res, next) => {
  try {
    const booking = await createBookingService(req.user.id, req.body);

    res.status(201).json({
      success: true,
      message: "Tạo yêu cầu đặt lịch xem phòng thành công",
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

export const getMyBookingsController = async (req, res, next) => {
  try {
    const { page, limit, status } = req.query;
    const result = await getMyBookingsService(req.user.id, page, limit, status);

    res.status(200).json({
      success: true,
      message: "Lấy danh sách lịch đặt thành công",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const getBookingDetailController = async (req, res, next) => {
  try {
    const booking = await getBookingDetailService(req.user.id, req.params.id);

    res.status(200).json({
      success: true,
      message: "Lấy chi tiết lịch đặt thành công",
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

export const cancelBookingController = async (req, res, next) => {
  try {
    const booking = await cancelBookingService(req.user.id, req.params.id);

    res.status(200).json({
      success: true,
      message: "Hủy lịch đặt thành công",
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

export const getLandlordBookingsController = async (req, res, next) => {
  try {
    const { page, limit, status } = req.query;
    const result = await getLandlordBookingsService(req.user.id, page, limit, status);

    res.status(200).json({
      success: true,
      message: "Lấy danh sách lịch đặt phòng thành công",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const getLandlordBookingDetailController = async (req, res, next) => {
  try {
    const booking = await getLandlordBookingDetailService(req.user.id, req.params.id);

    res.status(200).json({
      success: true,
      message: "Lấy chi tiết lịch đặt thành công",
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

export const confirmBookingController = async (req, res, next) => {
  try {
    const booking = await confirmBookingService(req.user.id, req.params.id);

    res.status(200).json({
      success: true,
      message: "Xác nhận lịch xem phòng thành công",
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

export const rejectBookingController = async (req, res, next) => {
  try {
    const booking = await rejectBookingService(req.user.id, req.params.id);

    res.status(200).json({
      success: true,
      message: "Từ chối lịch xem phòng thành công",
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

export const completeBookingController = async (req, res, next) => {
  try {
    const booking = await completeBookingService(req.user.id, req.params.id);

    res.status(200).json({
      success: true,
      message: "Hoàn tất lịch xem phòng thành công",
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};