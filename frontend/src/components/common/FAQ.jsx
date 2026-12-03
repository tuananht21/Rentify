import { useState } from "react";

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const questions = [
    {
      question: "RentHouse là gì?",
      answer: "RentHouse là nền tảng hỗ trợ người dùng tìm kiếm phòng trọ, căn hộ cho thuê và kết nối trực tiếp với chủ nhà một cách thuận tiện."
    },
    {
      question: "Làm thế nào để tìm phòng trọ phù hợp?",
      answer: "Bạn có thể tìm kiếm phòng trọ theo khu vực, mức giá, diện tích và các tiêu chí phù hợp với nhu cầu của mình."
    },
    {
      question: "Tôi có cần đăng ký tài khoản để sử dụng không?",
      answer: "Bạn có thể xem thông tin phòng trọ mà không cần đăng nhập. Tuy nhiên, để sử dụng các chức năng như yêu thích, nhắn tin và đặt phòng, bạn cần có tài khoản."
    },
    {
      question: "Làm thế nào để liên hệ với chủ nhà?",
      answer: "Bạn có thể liên hệ với chủ nhà thông qua chức năng nhắn tin trực tuyến trên hệ thống để trao đổi thêm thông tin về phòng trọ."
    },
    {
      question: "Tôi có thể đăng tin cho thuê phòng trọ không?",
      answer: "Có. Chủ nhà có thể đăng ký tài khoản và đăng tin cho thuê phòng trọ để tiếp cận những người đang có nhu cầu tìm kiếm."
    },
    {
      question: "Thông tin phòng trọ trên hệ thống có đáng tin cậy không?",
      answer: "RentHouse hướng đến việc cung cấp thông tin rõ ràng và hỗ trợ người dùng báo cáo những tin đăng có dấu hiệu sai lệch hoặc không phù hợp."
    },
    {
      question: "Tôi cần hỗ trợ khi gặp vấn đề thì phải làm sao?",
      answer: "Bạn có thể liên hệ với đội ngũ hỗ trợ thông qua trang liên hệ để được giải đáp và hướng dẫn khi cần thiết."
    }
  ];

  const toggleQuestion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="bg-rent-surface py-12 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center sm:mb-12">
          <h2 className="text-2xl font-bold text-rent-text sm:text-3xl">
            Câu hỏi thường gặp (F.A.Q)
          </h2>
          <div className="mx-auto mt-3 h-1 w-32 rounded-full bg-rent-primary" />
        </div>
        <div className="mx-auto max-w-7xl">
          {questions.map((item, index) => (
            <div key={index} className="border-b border-rent-border">
              <button
                type="button"
                aria-expanded={activeIndex === index}
                onClick={() => toggleQuestion(index)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left text-sm font-medium text-rent-text transition-colors hover:text-rent-primary sm:text-base"
              >
                <span>{item.question}</span>
                <svg
                  className={`size-4 shrink-0 transition-transform duration-300 ${activeIndex === index ? "rotate-180" : ""}`}
                  viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              <div className={`grid transition-all duration-300 ease-in-out ${activeIndex === index ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden">
                  <p className="pb-4 text-sm leading-6 text-rent-text-secondary">{item.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ