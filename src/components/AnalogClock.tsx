import { useEffect, useState } from "react";

export function AnalogClock() {
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const sec = time.getSeconds();
  const min = time.getMinutes();
  const hour = time.getHours() % 12;

  const secDeg = sec * 6;
  const minDeg = min * 6 + sec * 0.1;
  const hourDeg = hour * 30 + min * 0.5;

  const numerals = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative"
      }}
    >
      <div
        style={{
          width: "180px",
          height: "180px",
          borderRadius: "50%",
          backgroundColor: "#FFFFFF",
          border: "4px solid #E5E5EA",
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.15), inset 0 2px 6px rgba(0, 0, 0, 0.05)",
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        {/* Hour Numerals */}
        {numerals.map((num, i) => {
          const angle = (i * 30 * Math.PI) / 180;
          const r = 68; // radius from center
          const x = 90 + r * Math.sin(angle);
          const y = 90 - r * Math.cos(angle);
          return (
            <span
              key={num}
              style={{
                position: "absolute",
                left: `${x}px`,
                top: `${y}px`,
                transform: "translate(-50%, -50%)",
                fontFamily: "var(--font-sans)",
                fontSize: "12px",
                fontWeight: 600,
                color: "#1C1C1E",
                userSelect: "none"
              }}
            >
              {num}
            </span>
          );
        })}

        {/* 60 Minute Tick Marks */}
        {Array.from({ length: 60 }).map((_, i) => {
          const isMajor = i % 5 === 0;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                top: "4px",
                left: "50%",
                width: isMajor ? "2px" : "1px",
                height: isMajor ? "6px" : "3px",
                backgroundColor: isMajor ? "#8E8E93" : "#C7C7CC",
                transformOrigin: "50% 86px",
                transform: `translateX(-50%) rotate(${i * 6}deg)`
              }}
            />
          );
        })}

        {/* Hour Hand */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: "5px",
            height: "46px",
            backgroundColor: "#1C1C1E",
            borderRadius: "4px",
            transformOrigin: "bottom center",
            transform: `translate(-50%, -100%) rotate(${hourDeg}deg)`,
            boxShadow: "0 2px 6px rgba(0, 0, 0, 0.3)"
          }}
        />

        {/* Minute Hand */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: "3px",
            height: "64px",
            backgroundColor: "#2C2C2E",
            borderRadius: "4px",
            transformOrigin: "bottom center",
            transform: `translate(-50%, -100%) rotate(${minDeg}deg)`,
            boxShadow: "0 2px 6px rgba(0, 0, 0, 0.25)"
          }}
        />

        {/* Orange Second Hand */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: "1.5px",
            height: "72px",
            backgroundColor: "#FF9500",
            borderRadius: "2px",
            transformOrigin: "bottom center",
            transform: `translate(-50%, -100%) rotate(${secDeg}deg)`,
            zIndex: 10
          }}
        />

        {/* Center Orange Hub Pin */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            backgroundColor: "#FF9500",
            border: "2px solid #FFFFFF",
            transform: "translate(-50%, -50%)",
            zIndex: 11,
            boxShadow: "0 1px 4px rgba(0, 0, 0, 0.3)"
          }}
        />
      </div>
    </div>
  );
}
