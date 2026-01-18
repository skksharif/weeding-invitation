import React, { useEffect, useRef, useState } from "react";

export default function CoupleSection({
  title = "Groom & Bride",
  coupleImg = "couple.png",
  bgVideo = "bg4.png",
}) {
  const [isVisible, setIsVisible] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="couple" 
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 -z-10 bg-image-container"
        style={{
          backgroundImage: `url(${bgVideo})`,
        }}
      />

      <div className="relative w-full px-4 sm:px-6 md:px-8 lg:px-12 py-12 sm:py-16 md:py-20">
        {/* Title */}
        <h2 
          className={`font-dancing text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light tracking-wide mb-6 sm:mb-8 md:mb-10 transition-all duration-1000 ease-out elevated-text ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'
          }`}
        >
          {title}
        </h2>

        {/* Couple Image */}
        <div className="flex justify-center max-w-3xl mx-auto">
          <div 
            className={`w-full max-w-lg transition-all duration-1000 ease-out delay-300 ${
              isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'
            }`}
          >
            <div className={`relative rounded-frame overflow-hidden drop-shadow-2xl transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
              {/* Loading Shimmer */}
              {!imageLoaded && (
                <div className="absolute inset-0 bg-gradient-to-r from-white/10 via-white/20 to-white/10 animate-shimmer">
                  <div className="absolute inset-0 bg-white/5 backdrop-blur-sm" />
                </div>
              )}
              
              <img
                src={coupleImg}
                alt="Couple"
                className={`w-full h-auto object-cover transition-all duration-1000 ease-out delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'} ${imageLoaded ? 'blur-0' : 'blur-sm'}`}
                loading="lazy"
                onLoad={() => setImageLoaded(true)}
              />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .elevated-text {
          text-shadow: 
            0 2px 10px rgba(0, 0, 0, 0.5),
            0 4px 20px rgba(0, 0, 0, 0.3),
            0 8px 40px rgba(0, 0, 0, 0.2),
            0 0 60px rgba(255, 255, 255, 0.1);
          background: linear-gradient(
            180deg,
            rgba(255, 255, 255, 0.15),
            rgba(255, 255, 255, 0.05)
          );
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          padding: 1rem 2rem;
          border-radius: 16px;
          display: inline-block;
          margin: 0 auto;
          border: 1px solid rgba(255, 255, 255, 0.2);
          box-shadow: 
            0 10px 30px rgba(0, 0, 0, 0.3),
            inset 0 1px 0 rgba(255, 255, 255, 0.3);
        }

        .bg-image-container {
          background-size: cover;
          background-position: right center;
          background-attachment: fixed;
        }

        @media (min-width: 768px) {
          .bg-image-container {
            background-position: center;
          }
        }

        .rounded-frame {
          border-radius: clamp(22px, 6vw, 48px);
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        
        .animate-shimmer {
          animation: shimmer 2s infinite;
          background: linear-gradient(
            90deg,
            rgba(255, 255, 255, 0.05) 0%,
            rgba(255, 255, 255, 0.15) 50%,
            rgba(255, 255, 255, 0.05) 100%
          );
          background-size: 200% 100%;
        }
      `}</style>
    </section>
  );
}
