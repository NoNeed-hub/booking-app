import { useState, useEffect } from "react";

function OfferBanner({ isDarkMode }) {
  // تعيين الوقت المتبقي بالثواني (مثلاً 10 دقائق = 600 ثانية)
  const [timeLeft, setTimeLeft] = useState(600);

  useEffect(() => {
    // إنشاء المؤقت ليعمل كل ثانية (1000 مللي ثانية)
    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    // دالة التنظيف (Cleanup) لإيقاف المؤقت عند إزالة المكون منعاً لتسريب الذاكرة
    return () => {
      clearInterval(timer);
    };
  }, []);

  // حساب الدقائق والثواني للعرض
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const bannerStyle = {
    backgroundColor: isDarkMode ? "#2c2c2c" : "#e3f2fd",
    color: isDarkMode ? "#ffffff" : "#0d47a1",
    padding: "12px 20px",
    borderRadius: "8px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    margin: "20px 0",
    fontWeight: "bold",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
  };

  const timerStyle = {
    backgroundColor: isDarkMode ? "#121212" : "#ffffff",
    padding: "5px 12px",
    borderRadius: "5px",
    color: "#ff4757",
    letterSpacing: "1px",
  };

  return (
    <div style={bannerStyle}>
      <span>⚡ Special Offer: 20% off on all consultation bookings!</span>
      <span style={timerStyle}>
        Expires in: {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
      </span>
    </div>
  );
}

export default OfferBanner;

