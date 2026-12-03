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
        </div>

        {/* Liên kết hệ thống */}
        <div className="footer-links">
          <div>
            <h3 className="footer-title">HỆ THỐNG</h3>
            <div className="footer-link-list">
              <Link to="#" className="footer-link">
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

        <div>
          <h3 className="footer-title mb-5">KẾT NỐI VỚI CHÚNG TÔI</h3>
          <div className="flex flex-col gap-4 text-sm text-gray-300">
            <a href="tel:0905528306" className="footer-contact">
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
              0905.528.306
            </a>

            <a href="#" className="footer-contact">
              <span className="footer-contact-icon font-bold">Zalo</span>
              0935837035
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
              tuananhcepdn@gmail.com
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
              <span className="pt-2 text-gray-300">Địa chỉ: Đà Nẵng, Việt Nam</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p className="footer-copyright">
            © 2026 RentHouse. Tất cả quyền được bảo lưu.
          </p>

          <div className="footer-bottom-links">
            <Link to="#" className="footer-bottom-link">
              Chính sách bảo mật
            </Link>
            <Link to="#" className="footer-bottom-link">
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