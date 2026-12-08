const Bookings = () => {
  return (
    <section className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-2xl font-bold text-rent-text">Lịch hẹn & Đặt phòng</h1>
      <p className="mt-1 text-sm text-rent-text-secondary">
        Theo dõi các yêu cầu xem phòng và đặt phòng của bạn.
      </p>

      <div className="mt-6 rounded-xl border border-dashed border-gray-300 bg-rent-surface p-8 text-center text-sm text-rent-text-secondary">
        Chưa có lịch hẹn hoặc đơn đặt phòng nào.
      </div>
    </section>
  );
};

export default Bookings;
