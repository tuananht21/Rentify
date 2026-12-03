import { Link } from "react-router-dom";
import FAQ from "../../components/common/FAQ";
import Benefits from "../../components/common/Benefits";

const Home = () => {
  return (
    <>
      <section className="bg-rent-surface">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-10 px-4 py-12 sm:px-6 sm:py-14 md:flex-row md:gap-8 lg:gap-12 lg:px-8 lg:py-16">
          <div className="w-full md:w-1/2">
            <h1 className="text-3xl font-bold leading-snug text-rent-primary md:text-4xl">
              Tìm phòng dễ dàng
              <br />
              Kết nối nhanh chóng
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-6 text-rent-text-secondary md:text-base">
              Nền tảng hỗ trợ tìm kiếm và kết nối phòng trọ nhanh chóng. Khám phá
              những không gian phù hợp với nhu cầu và ngân sách của bạn.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-rent-text">
              <li className="flex items-center gap-2">
                <svg className="size-4 shrink-0 text-rent-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 0 1 0 1.414l-7.5 7.5a1 1 0 0 1-1.414 0l-3.5-3.5a1 1 0 1 1 1.414-1.414l2.793 2.793 6.793-6.793a1 1 0 0 1 1.414 0Z" clipRule="evenodd" />
                </svg>
                Tìm kiếm phòng trọ theo nhu cầu
              </li>
              <li className="flex items-center gap-2">
                <svg className="size-4 shrink-0 text-rent-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 0 1 0 1.414l-7.5 7.5a1 1 0 0 1-1.414 0l-3.5-3.5a1 1 0 1 1 1.414-1.414l2.793 2.793 6.793-6.793a1 1 0 0 1 1.414 0Z" clipRule="evenodd" />
                </svg>
                Kết nối trực tiếp với chủ trọ
              </li>
              <li className="flex items-center gap-2">
                <svg className="size-4 shrink-0 text-rent-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 0 1 0 1.414l-7.5 7.5a1 1 0 0 1-1.414 0l-3.5-3.5a1 1 0 1 1 1.414-1.414l2.793 2.793 6.793-6.793a1 1 0 0 1 1.414 0Z" clipRule="evenodd" />
                </svg>
                Cập nhật thông tin phòng trọ liên tục
              </li>
            </ul>
            <Link to="/phong-tro" className="mt-6 inline-flex items-center justify-center rounded-md bg-rent-primary 
              px-7 py-2.5 text-sm font-semibold text-white transition hover:bg-rent-primary-hover">Khám phá ngay</Link>
          </div>
          <div className="flex w-full items-center justify-center md:w-1/2">
            <img src="/images/undraw_sweet-home_b054.svg" alt="Tìm kiếm phòng trọ" className="w-full max-w-md lg:max-w-lg"/>
          </div>
        </div>
      </section>
      
      <Benefits />
      <FAQ />

      <section className="bg-rent-surface py-12 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-sky-950 to-blue-900 px-6 py-12 text-center text-white sm:px-10 sm:py-14">
            <div className="pointer-events-none absolute -left-5 top-8 size-20 rounded-full bg-white/5" />
            <div className="pointer-events-none absolute right-1/4 top-4 size-3 rounded-full bg-white/10" />
            <div className="pointer-events-none absolute right-12 top-10 size-8 rounded-full bg-white/5" />
            <div className="pointer-events-none absolute bottom-0 left-1/3 size-24 rounded-full bg-white/5" />
            <div className="relative z-10 mx-auto max-w-2xl">
              <h2 className="mb-3 text-2xl font-bold sm:text-3xl">
                Tìm được phòng ưng ý chưa?
              </h2>
              <p className="mb-6 text-sm leading-relaxed text-blue-100 sm:text-base">
                Khám phá hàng trăm phòng phù hợp với nhu cầu và ngân sách của bạn ngay hôm nay!
              </p>
              <Link to="/phong-tro" className="inline-flex items-center justify-center rounded-md bg-sky-500 px-7 py-2.5 text-sm font-semibold 
                text-white shadow-sm transition hover:bg-sky-400">Xem thêm</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home