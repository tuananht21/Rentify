const Chat = () => {
  return (
    <section className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-2xl font-bold text-rent-text">Tin nhắn</h1>
      <p className="mt-1 text-sm text-rent-text-secondary">
        Trao đổi trực tiếp với chủ trọ và người thuê.
      </p>

      <div className="mt-6 rounded-xl border border-dashed border-gray-300 bg-rent-surface p-8 text-center text-sm text-rent-text-secondary">
        Chưa có cuộc trò chuyện nào.
      </div>
    </section>
  );
};

export default Chat;
