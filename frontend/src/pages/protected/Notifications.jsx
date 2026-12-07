const Notifications = () => {
  return (
    <section className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-2xl font-bold text-rent-text">Thông báo</h1>
      <p className="mt-1 text-sm text-rent-text-secondary">
        Cập nhật mới nhất về lịch hẹn, tin nhắn và phòng trọ của bạn.
      </p>

      <div className="mt-6 rounded-xl border border-dashed border-gray-300 bg-rent-surface p-8 text-center text-sm text-rent-text-secondary">
        Bạn chưa có thông báo nào.
      </div>
    </section>
  );
};

export default Notifications;
