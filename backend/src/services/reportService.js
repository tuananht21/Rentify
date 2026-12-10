import reportModel from "../models/reportModel.js";
import roomModel from "../models/roomModel.js";
import ApiError from "../utils/ApiError.js";

export const createReportService = async (userId, data) => {
  const { roomId, reason, description } = data;

  if (roomId) {
    const room = await roomModel.findById(roomId);

    if (!room) {
      throw new ApiError(404, "Room not found.");
    }
  }

  const report = new reportModel({
    userId,
    roomId: roomId || null,
    reason,
    description,
  });

  return await report.save();
};

export const getMyReportsService = async (userId) => {
  return await reportModel.find({ userId }).populate("roomId").sort({ createdAt: -1 });
};

export const getReportDetailService = async (reportId, userId) => {
  const report = await reportModel.findOne({ _id: reportId, userId })
    .populate("roomId");

  if (!report) {
    throw new ApiError(404, "Report not found.");
  }

  return report;
};

export const updateReportStatusService = async (reportId, status) => {
  const report = await reportModel.findById(reportId);

  if (!report) {
    throw new ApiError(404, "Report not found.");
  }

  report.status = status;

  return await report.save();
};

export const deleteReportService = async (reportId, userId) => {
  const report = await reportModel.findOne({ _id: reportId, userId });

  if (!report) {
    throw new ApiError(404, "Report not found.");
  }

  if (report.status !== "pending") {
    throw new ApiError(400, "Only pending reports can be deleted.");
  }

  await reportModel.findByIdAndDelete(reportId);

  return report;
};