const Benefits = () => {
  const items = [
    {
      image: "/images/web-search.svg",
      title: "Dễ dàng tìm kiếm",
      description: "Tìm kiếm phòng trọ phù hợp với khu vực, ngân sách và nhu cầu của bạn một cách nhanh chóng.",
    },
    {
      image: "/images/connect-owner.svg",
      title: "Kết nối nhanh chóng",
      description: "Liên hệ trực tiếp với chủ trọ, trao đổi thông tin và nhanh chóng tìm được nơi ở phù hợp.",
    },
    {
      image: "/images/protection-enabled_pve7.svg",
      title: "Thông tin minh bạch",
      description: "Cung cấp hình ảnh, thông tin phòng trọ và tiện ích rõ ràng giúp bạn dễ dàng lựa chọn.",
    },
  ];

  return (
    <section className="py-12 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center sm:mb-12">
          <h2 className="text-2xl font-bold text-rent-text sm:text-3xl">
            Giải pháp tìm phòng toàn diện
          </h2>
          <div className="mx-auto mt-3 h-1 w-32 rounded-full bg-rent-primary" />
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-6 lg:gap-8">
          {items.map((item, index) => (
            <div key={index} className="mx-auto flex w-full max-w-md flex-col items-center text-center md:max-w-none">
              <div className="flex h-52 w-full items-center justify-center overflow-hidden rounded-xl bg-rent-secondary md:h-44 lg:h-56">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-contain p-3"
                />
              </div>

              <h3 className="mt-5 text-lg font-bold text-rent-text">
                {item.title}
              </h3>

              <p className="mt-2 max-w-sm text-sm leading-6 text-rent-text-secondary">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits