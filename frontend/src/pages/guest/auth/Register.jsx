import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useToast } from "../../hooks/useToast";
import { useFormik } from "formik";
import { registerApi } from "../../apis/clients/authApi";
import { registerValidation } from "../../validations/authValidation";
import MainContainer from "../../components/layouts/guest/MainContainer";

const Register = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { handleShowToast } = useToast();

  const formik = useFormik({
    initialValues: {
      userName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validationSchema: registerValidation,
    onSubmit: async (values) => {
      setIsLoading(true);

      try {
        const { userName, email, password } = values;
        const res = await registerApi(userName, email, password);

        if (res.success) {
          navigate("/login");
          handleShowToast(res.message, "success");
          formik.resetForm();
        } else {
          handleShowToast(res.message, "error");
        }
      } catch (error) {
        console.error(error);
        handleShowToast(error.response?.data?.message || error.message, "error");
      } finally {
        setIsLoading(false);
      }
    },
  });

  return (
    <MainContainer>
      <div className="flex min-h-screen items-center justify-center bg-base-200 px-4 py-8">
        <form onSubmit={formik.handleSubmit} className="w-full max-w-[400px] rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm sm:p-8">
          <div className="mb-7 text-center">
            <h1 className="text-2xl font-bold text-rent-text">Tạo tài khoản</h1>
            <p className="mt-2 text-sm leading-relaxed text-rent-text-secondary">
              Đăng ký để trải nghiệm hệ thống Rent
            </p>
          </div>

          <div className="mt-4">
            <label htmlFor="userName" className="mb-2 block text-sm font-semibold text-rent-text">
              Họ và tên
            </label>
            <input id="userName" type="text" name="userName" placeholder="Nhập họ và tên"
              onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.userName}
              className="w-full rounded-lg border border-rent-border bg-base-100 px-4 py-3 text-sm text-rent-text outline-none transition focus:border-rent-primary focus:ring-2 focus:ring-rent-primary/10"/>
            {formik.errors.userName && formik.touched.userName && (
              <p className="mt-1.5 text-sm text-rent-error">{formik.errors.userName}</p>
            )}
          </div>

          <div className="mt-5">
            <label htmlFor="email" className="mb-2 block text-sm font-semibold text-rent-text">
              Email
            </label>
            <input id="email" type="email" name="email" placeholder="mail@site.com"
              onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.email}
              className="w-full rounded-lg border border-rent-border bg-base-100 px-4 py-3 text-sm text-rent-text outline-none transition focus:border-rent-primary focus:ring-2 focus:ring-rent-primary/10"/>
            {formik.errors.email && formik.touched.email && (
              <p className="mt-1.5 text-sm text-rent-error">{formik.errors.email}</p>
            )}
          </div>

          <div className="mt-5">
            <label htmlFor="password" className="mb-2 block text-sm font-semibold text-rent-text">
              Mật khẩu
            </label>
            <input id="password" type="password" name="password" placeholder="Nhập mật khẩu"
              onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.password}
              className="w-full rounded-lg border border-rent-border bg-base-100 px-4 py-3 text-sm text-rent-text outline-none transition focus:border-rent-primary focus:ring-2 focus:ring-rent-primary/10"/>
            {formik.errors.password && formik.touched.password && (
              <p className="mt-1.5 text-sm text-rent-error">{formik.errors.password}</p>
            )}
          </div>

          <div className="mt-5">
            <label htmlFor="confirmPassword" className="mb-2 block text-sm font-semibold text-rent-text">
              Xác nhận mật khẩu
            </label>
            <input id="confirmPassword" type="password" name="confirmPassword" placeholder="Nhập lại mật khẩu"
              onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.confirmPassword}
              className="w-full rounded-lg border border-rent-border bg-base-100 px-4 py-3 text-sm text-rent-text outline-none transition focus:border-rent-primary focus:ring-2 focus:ring-rent-primary/10"/>
            {formik.errors.confirmPassword && formik.touched.confirmPassword && (
              <p className="mt-1.5 text-sm text-rent-error">{formik.errors.confirmPassword}</p>
            )}
          </div>

          <button type="submit" disabled={isLoading} className="mt-6 w-full rounded-lg bg-rent-primary py-3 text-sm font-semibold text-white transition hover:bg-rent-primary-hover disabled:cursor-not-allowed disabled:opacity-60">
            {isLoading ? "Đang đăng ký..." : "Đăng ký"}
          </button>

          <div className="mt-6 text-center text-sm text-rent-text-secondary">
            Bạn đã có tài khoản?
            <Link to="/login" className="ml-1 font-semibold text-rent-primary hover:underline">
              Đăng nhập
            </Link>
          </div>
        </form>
      </div>
    </MainContainer>
  );
};

export default Register;