import { Link } from 'react-router-dom';
import { useInfo } from '../../../hooks/useInfo';
import Logo from '../../common/Logo';

const Navbar = () => {
  const { info } = useInfo();

  const isLoggedIn = Object.keys(info).length > 0;
  const isLandlord = info?.role === 'landlord';

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex shrink-0 items-center gap-2.5">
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
        </div>

        <div className="navbar-links">
          <Link to="/" className="navbar-link">
            Trang chủ
          </Link>

          <Link to="/gioi-thieu" className="navbar-link">
            Giới thiệu
          </Link>

          <div className="navbar-dropdown">
            <div className="navbar-dropdown-menu">
              <div className="navbar-dropdown-content">
                <Link to="/phong-tro" className="navbar-dropdown-item">
                  Phòng trọ
                </Link>
                <Link to="/ky-tuc-xa" className="navbar-dropdown-item">
                  Ký túc xá
                </Link>
              </div>
            </div>

            <button type="button" className="navbar-dropdown-button">
              Loại hình cho thuê
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </div>

          <Link to="/lien-he" className="navbar-link">
            Liên hệ
          </Link>
        </div>

        <div className="flex items-center gap-2">
          {!isLoggedIn ? (
            <>
              <Link to="/login" className="navbar-login">
                Đăng nhập
              </Link>
              <Link to="/register" className="navbar-register">
                Đăng ký
              </Link>
            </>
          ) : (
            isLandlord && (
              <Link to="/landlord/rooms/create" className="navbar-post">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
                Đăng tin
              </Link>
            )
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar