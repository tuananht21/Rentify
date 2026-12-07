import { Link } from "react-router-dom";
import { useInfo } from "../../../hooks/useInfo";
import Logo from "../../common/Logo";

const Header = () => {
  const { info } = useInfo();
  const isLandlord = info?.role === "landlord";

  return (
    <header className="bg-rent-surface shadow-sm sticky top-0 z-50">
      <nav className="navbar">
        <div className="navbar-container">
          <Link to="/" className="flex shrink-0 items-center gap-2">
            <Logo />
            <div className="flex flex-col justify-center">
              <span className="text-lg font-extrabold leading-tight tracking-tight text-rent-primary lg:text-xl">
                RentHouse
              </span>
              <span className="text-[9px] font-medium leading-tight text-rent-text-secondary lg:text-[10px]">
                Find Your Perfect Home
              </span>
            </div>
          </Link>

          <div className="navbar-links hidden md:flex">
            <Link to="/profile" className="navbar-link">Hồ sơ</Link>
            <Link to="/favorites" className="navbar-link">Yêu thích</Link>
            <Link to="/bookings" className="navbar-link">Đặt phòng</Link>
            <Link to="/chat" className="navbar-link">Tin nhắn</Link>
            <Link to="/notifications" className="navbar-link">Thông báo</Link>
            {isLandlord && (
              <>
                <Link to="/landlord/rooms" className="navbar-link">Phòng của tôi</Link>
                <Link to="/landlord/bookings" className="navbar-link">Duyệt lịch hẹn</Link>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Link to="/" className="navbar-link">Trang chủ</Link>
            <Link to="/logout" className="navbar-login">Đăng xuất</Link>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;