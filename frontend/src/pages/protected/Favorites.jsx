const Favorites = () => {
  return (
    <section className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-2xl font-bold text-rent-text">Phòng yêu thích</h1>
      <p className="mt-1 text-sm text-rent-text-secondary">
        Danh sách các phòng trọ bạn đã lưu để xem lại sau.
      </p>

      <div className="mt-6 rounded-xl border border-dashed border-gray-300 bg-rent-surface p-8 text-center text-sm text-rent-text-secondary">
        Chưa có phòng yêu thích nào.
      </div>
    </section>
  );
};

export default Favorites;
