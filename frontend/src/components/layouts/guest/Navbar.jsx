import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useInfo } from '../../../hooks/useInfo';
import Logo from '../../common/Logo';

const Navbar = () => {
  const { info } = useInfo();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isLoggedIn = Object.keys(info).length > 0;
  const isLandlord = info?.role === 'landlord';
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <button
          type="button"
          className="navbar-mobile-toggle md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Menu" aria-expanded={isMenuOpen}>
          <svg xmlns="http://www.w3.org/2000/svg" className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {isMenuOpen ? (
              <path d="M18 6 6 18M6 6l12 12" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        <Link to="/" className="flex shrink-0 items-center gap-2" onClick={closeMenu}>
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
          <Link to="/" className="navbar-link">Trang chủ</Link>
          <Link to="/about" className="navbar-link">Giới thiệu</Link>

          <div className="navbar-dropdown">
            <button type="button" className="navbar-dropdown-button">
              Loại hình cho thuê
              <svg xmlns="http://www.w3.org/2000/svg" className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            <div className="navbar-dropdown-menu">
              <div className="navbar-dropdown-content">
                <Link to="/phong-tro" className="navbar-dropdown-item">Phòng trọ</Link>
                <Link to="/ky-tuc-xa" className="navbar-dropdown-item">Ký túc xá</Link>
              </div>
            </div>
          </div>
          <Link to="/contact" className="navbar-link">Liên hệ</Link>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          {!isLoggedIn ? (
            <>
              <Link to="/login" className="navbar-login">Đăng nhập</Link>
              <Link to="/register" className="navbar-register">Đăng ký</Link>
            </>
          ) : (
            isLandlord && (
              <Link to="/landlord/rooms/create" className="navbar-post">
                <svg xmlns="http://www.w3.org/2000/svg" className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path d="M12 5v14M5 12h14" />
                </svg>
                Đăng tin
              </Link>
            )
          )}
        </div>

        {isMenuOpen && (
          <div className="navbar-mobile-menu md:hidden">
            <Link to="/" onClick={closeMenu}>Trang chủ</Link>
            <Link to="/about" onClick={closeMenu}>Giới thiệu</Link>
            <Link to="/phong-tro" onClick={closeMenu}>Phòng trọ</Link>
            <Link to="/ky-tuc-xa" onClick={closeMenu}>Ký túc xá</Link>
            <Link to="/contact" onClick={closeMenu}>Liên hệ</Link>

            {!isLoggedIn ? (
              <div className="navbar-mobile-actions">
                <Link to="/login" className="navbar-login" onClick={closeMenu}>Đăng nhập</Link>
                <Link to="/register" className="navbar-register" onClick={closeMenu}>Đăng ký</Link>
              </div>
            ) : (
              isLandlord && (
                <Link to="/landlord/rooms/create" className="navbar-post" onClick={closeMenu}>
                  Đăng tin
                </Link>
              )
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar