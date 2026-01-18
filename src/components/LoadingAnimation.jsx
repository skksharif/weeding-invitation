import React from "react";

export function LoadingAnimation() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-b from-[#3d1e1e] via-[#5c2e3e] to-[#6B1B2A] overflow-hidden">
      {/* Animated Mandala Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          {/* Outer rotating circle */}
          <div
            className="w-64 h-64 border-2 border-[#D4AF37] rounded-full"
            style={{
              animation: "spin 8s linear infinite",
            }}
          >
            {/* Inner spinning circle */}
            <div
              className="absolute inset-0 border-2 border-transparent border-t-[#C9A961] border-r-[#C9A961] rounded-full"
              style={{
                animation: "spin 4s linear infinite reverse",
              }}
            />
          </div>

          {/* Pulsing center dot */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-gradient-to-br from-[#D4AF37] to-[#C9A961] rounded-full"
            style={{
              animation: "pulse 2s ease-in-out infinite",
            }}
          />
        </div>
      </div>

      {/* Loading Text */}
      <div className="relative z-10 text-center">
        <div className="mb-12">
          <h1
            className="text-4xl sm:text-5xl font-serif font-bold text-[#FFF7E6] mb-4"
            style={{
              fontFamily: '"Dancing Script", cursive',
              letterSpacing: "2px",
              animation: "fadeInUp 0.8s ease-out",
            }}
          >
            ✨ Preparing Your Invitation ✨
          </h1>
          <p
            className="text-lg text-[#D4AF37] font-light tracking-widest"
            style={{
              fontFamily: '"Cinzel", serif',
              animation: "fadeInUp 0.8s ease-out 0.2s both",
            }}
          >
            A moment of elegance...
          </p>
        </div>

        {/* Animated ornament dots */}
        <div className="flex justify-center gap-3 mb-8">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-3 h-3 rounded-full bg-[#D4AF37]"
              style={{
                animation: `bounce 1.4s ease-in-out infinite`,
                animationDelay: `${i * 0.2}s`,
              }}
            />
          ))}
        </div>

        {/* Decorative line */}
        <div
          className="w-32 h-1 mx-auto bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
          style={{
            animation: "fadeInUp 0.8s ease-out 0.4s both",
          }}
        />
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;700&family=Cinzel:wght@400;600&display=swap');

        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.3);
            opacity: 0.7;
          }
        }

        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
            opacity: 1;
          }
          50% {
            transform: translateY(-12px);
            opacity: 0.7;
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
