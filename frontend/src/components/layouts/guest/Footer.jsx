import { Link } from "react-router-dom";
import Logo from "../../common/Logo";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="flex flex-col">
          <Link to="#" className="footer-logo">
            <Logo />

            <div className="flex flex-col justify-center">
              <span className="text-lg font-extrabold leading-tight tracking-tight text-white">
                RentHouse
              </span>
              <span className="text-[9px] font-medium leading-tight text-rent-text-secondary">
                Find Your Perfect Home
              </span>
            </div>
          </Link>

          <p className="footer-description">
            RENT - Nền tảng kết nối người thuê và chủ trọ, giúp bạn dễ dàng tìm
            kiếm không gian sống phù hợp, tiết kiệm thời gian và chi phí.
          </p>

          <h3 className="footer-subtitle mt-7">TẠI SAO CHỌN RENT?</h3>

          <div className="flex flex-col gap-4">
            <div className="footer-feature">
              <span className="footer-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
              </span>

              <div>
                <p className="text-sm font-semibold text-white">
                  Tìm kiếm dễ dàng
                </p>
                <p className="text-xs text-slate-300">
                  Bộ lọc đa dạng, nhanh chóng tìm phòng phù hợp
                </p>
              </div>
            </div>

            <div className="footer-feature">
              <span className="footer-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </span>

              <div>
                <p className="text-sm font-semibold text-white">
                  Thông tin minh bạch
                </p>
                <p className="text-xs text-slate-300">
                  Thông tin phòng trọ rõ ràng, đáng tin cậy
                </p>
              </div>
            </div>

            <div className="footer-feature">
              <span className="footer-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="10" cy="7" r="4" />
                  <path d="M20 8v6M23 11h-6" />
                </svg>
              </span>

              <div>
                <p className="text-sm font-semibold text-white">
                  Kết nối thuận tiện
                </p>
                <p className="text-xs text-slate-300">
                  Kết nối trực tiếp giữa người thuê và chủ trọ
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Liên kết hệ thống */}
        <div className="footer-links">
          <div>
            <h3 className="footer-title">HỆ THỐNG</h3>
            <div className="footer-link-list">
              <Link to="/blog" className="footer-link">
                Blog
              </Link>
              <Link to="#" className="footer-link">
                Hướng dẫn
              </Link>
              <Link to="/contact" className="footer-link">
                Liên hệ
              </Link>
            </div>
          </div>

          <div>
            <h3 className="footer-title">DÀNH CHO CHỦ TRỌ</h3>
            <div className="footer-link-list">
              <Link to="#" className="footer-link">
                Giới thiệu dành cho chủ trọ
              </Link>
              <Link to="/landlord/rooms/create" className="footer-link">
                Đăng tin cho thuê
              </Link>
              <Link to="#" className="footer-link">
                Quản lý phòng trọ
              </Link>
            </div>
          </div>

          <div>
            <h3 className="footer-title">THÔNG TIN</h3>
            <div className="footer-link-list">
              <Link to="#" className="footer-link">
                Điều khoản sử dụng
              </Link>
              <Link to="#" className="footer-link">
                Chính sách bảo mật
              </Link>
              <Link to="#" className="footer-link">
                Quy chế hoạt động
              </Link>
            </div>
          </div>
        </div>

        {/* Thông tin liên hệ */}
        <div>
          <h3 className="footer-title mb-5">KẾT NỐI VỚI CHÚNG TÔI</h3>

          <div className="flex flex-col gap-4 text-sm text-gray-300">
            <a href="tel:0332661579" className="footer-contact">
              <span className="footer-contact-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  <path d="M3 5a2 2 0 0 1 2-2h3.3a1 1 0 0 1 1 .8l1.1 4.4a1 1 0 0 1-.5 1.1l-2.2 1.3a11 11 0 0 0 5.7 5.7l1.3-2.2a1 1 0 0 1 1.1-.5l4.4 1.1a1 1 0 0 1 .8 1V19a2 2 0 0 1-2 2h-1C9.6 21 3 14.4 3 6V5z" />
                </svg>
              </span>
              033.266.1579
            </a>

            <a href="#" className="footer-contact">
              <span className="footer-contact-icon font-bold">Zalo</span>
              0332661579
            </a>

            <a href="mailto:contact@renthouse.com" className="footer-contact">
              <span className="footer-contact-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  <path d="M3 7l9 6 9-6M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />
                </svg>
              </span>
              contact@renthouse.com
            </a>

            <div className="flex items-start gap-3">
              <span className="footer-contact-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </span>
              <span className="pt-2 text-gray-300">Địa chỉ: Việt Nam</span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <a href="#" rel="noreferrer" className="footer-social">
              Facebook
            </a>
            <a href="#" rel="noreferrer" className="footer-social">
              TikTok
            </a>
            <a href="#" rel="noreferrer" className="footer-social">
              YouTube
            </a>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p className="footer-copyright">
            © 2026 RentHouse. Tất cả quyền được bảo lưu.
          </p>

          <div className="footer-bottom-links">
            <Link to="/privacy-policy" className="footer-bottom-link">
              Chính sách bảo mật
            </Link>

            <Link to="/terms" className="footer-bottom-link">
              Điều khoản sử dụng
            </Link>

            <Link to="/contact" className="footer-bottom-link">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer