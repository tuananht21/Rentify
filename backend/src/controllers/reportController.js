import {
  createReportService,
  getMyReportsService,
  getReportDetailService,
  updateReportStatusService,
  deleteReportService,
} from "../services/reportService.js";

export const createReportController = async (req, res, next) => {
  try {
    const report = await createReportService(req.user.id, req.body);

    return res.status(201).json({
      success: true,
      message: "Gửi báo cáo thành công.",
      data: report,
    });
  } catch (error) {
    next(error);
  }
};

export const getMyReportsController = async (req, res, next) => {
  try {
    const reports = await getMyReportsService(req.user.id);

    return res.status(200).json({
      success: true,
      message: "Lấy danh sách báo cáo thành công.",
      data: reports,
    });
  } catch (error) {
    next(error);
  }
};

export const getReportDetailController = async (req, res, next) => {
  try {
    const report = await getReportDetailService(req.params.reportId, req.user.id);

    return res.status(200).json({
      success: true,
      message: "Lấy thông tin báo cáo thành công.",
      data: report,
    });
  } catch (error) {
    next(error);
  }
};

export const updateReportStatusController = async (req, res, next) => {
  try {
    const report = await updateReportStatusService(req.params.reportId, req.body.status);

    return res.status(200).json({
      success: true,
      message: "Cập nhật trạng thái báo cáo thành công.",
      data: report,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteReportController = async (req, res, next) => {
  try {
    const report = await deleteReportService(req.params.reportId, req.user.id);

    return res.status(200).json({
      success: true,
      message: "Xóa báo cáo thành công.",
      data: report,
    });
  } catch (error) {
    next(error);
  }
};