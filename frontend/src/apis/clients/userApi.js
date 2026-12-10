import instance from "../../utils/customizeAxios";

const updateProfileApi = (formData = {}) => {
  const URL_API = "user/profile";
  const data = formData;

  return instance.patch(URL_API, data);
};

export {
  updateProfileApi,
};
//