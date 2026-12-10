import mongoose from "mongoose";
import reportModel from "../models/reportModel.js";
import roomModel from "../models/roomModel.js";
import ApiError from "../utils/ApiError.js";

export const createReportService = async (userId, data) => {
  const { roomId, reason, description } = data;

  if (roomId) {
    if (!mongoose.Types.ObjectId.isValid(roomId)) {
      throw new ApiError(400, "Room ID không hợp lệ.");
    }

    const room = await roomModel.findById(roomId);

    if (!room) {
      throw new ApiError(404, "Không tìm thấy phòng.");
    }
  }

  return await reportModel.create({
    userId,
    roomId: roomId || null,
    reason,
    description,
  });
};

export const getMyReportsService = async (userId) => {
  return await reportModel.find({ userId })
    .populate("roomId")
    .sort({ createdAt: -1 });
};

export const getReportDetailService = async (reportId, userId) => {
  if (!mongoose.Types.ObjectId.isValid(reportId)) {
    throw new ApiError(400, "Report ID không hợp lệ.");
  }

  const report = await reportModel.findOne({
    _id: reportId,
    userId,
  }).populate("roomId");

  if (!report) {
    throw new ApiError(404, "Không tìm thấy báo cáo.");
  }

  return report;
};

export const updateReportStatusService = async (reportId, status) => {
  if (!mongoose.Types.ObjectId.isValid(reportId)) {
    throw new ApiError(400, "Report ID không hợp lệ.");
  }

  const report = await reportModel.findById(reportId);

  if (!report) {
    throw new ApiError(404, "Không tìm thấy báo cáo.");
  }

  report.status = status;

  return await report.save();
};

export const deleteReportService = async (reportId, userId) => {
  if (!mongoose.Types.ObjectId.isValid(reportId)) {
    throw new ApiError(400, "Report ID không hợp lệ.");
  }

  const report = await reportModel.findOneAndDelete({
    _id: reportId,
    userId,
    status: "pending",
  });

  if (!report) {
    throw new ApiError(404,"Không tìm thấy báo cáo hoặc báo cáo không còn ở trạng thái chờ xử lý.");
  }

  return report;
};