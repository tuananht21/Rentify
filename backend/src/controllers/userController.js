import { updateProfileService } from "../services/userService.js";

const updateProfileController = async (req, res, next) => {

  try {

    const { id } = req.user;
    const { userName, phone } = req.body;
    const avatar = req.file?.path;

    const user = await updateProfileService(id, userName, phone, avatar);

    res.status(200).json({
      statusCode: 200,
      success: true,
      data: user,
      message: "Cập nhật thông tin thành công!",
    });

  } catch (error) {
    next(error);
  }

};

export {
  updateProfileController,
};