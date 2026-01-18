import React, { useEffect, useRef, useState } from "react";
import { FaMapMarkedAlt, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";

export default function InviteEventSection({
  title = "We invite you!",
  venueName = "Bhimavaram",
  address = "Bhimavaram, Andhra Pradesh, India",
  dateTime = "2026. 03. 10. SUN 09:45 AM",
  mapUrl = "https://www.google.com/maps/place/Bhimavaram,+Andhra+Pradesh/",
  mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d61234.56789!2d81.52345!3d16.54321!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a37c65e23456789%3A0x1234567890abcdef!2sBhimavaram%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin",
  image = "bg3.png",
}) {
  const [isVisible, setIsVisible] = useState(false);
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
      id="events" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-10 sm:py-14"
      style={{
        backgroundImage: `url('${image}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Dark overlay for better content readability */}
      <div className="absolute inset-0 bg-black/20" />

      <div className="relative mx-auto w-full max-w-7xl px-4">
        {/* Title */}
        <div 
          className={`mx-auto mb-8 sm:mb-12 max-w-2xl text-center transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'
          }`}
        >
          <h2 className="font-dancing text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light tracking-wide text-white drop-shadow-2xl mb-3">
            {title}
          </h2>
          <div className="h-0.5 w-24 mx-auto bg-gradient-to-r from-transparent via-white to-transparent opacity-50" />
        </div>

        {/* Creative Venue Display */}
        <div 
          className={`relative transition-all duration-1000 ease-out delay-300 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          {/* Centered Glass Card */}
          <div className="max-w-3xl mx-auto">
            <div className="relative rounded-2xl sm:rounded-3xl border border-white/30 bg-white/10 backdrop-blur-2xl shadow-[0_25px_80px_rgba(0,0,0,0.35)] overflow-hidden">
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/10 pointer-events-none" />
              
              {/* Content */}
              <div className="relative p-5 sm:p-8 md:p-10">
                {/* Venue Name - Hero Style */}
                <div className="text-center mb-6 sm:mb-8">
                  <div className="inline-block">
                    <p className="font-elegant text-[10px] sm:text-xs uppercase tracking-[0.3em] text-white/80 mb-1.5">
                      ✦ Venue ✦
                    </p>
                    <h3 className="font-dancing text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-white drop-shadow-2xl">
                      {venueName}
                    </h3>
                    <div className="mt-3 h-px w-full bg-gradient-to-r from-transparent via-white/50 to-transparent" />
                  </div>
                </div>

                {/* Info Grid */}
                <div className="grid sm:grid-cols-2 gap-5 sm:gap-6 mb-6 sm:mb-8">
                  {/* Location */}
                  <div className="text-center sm:text-left">
                    <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white/20 backdrop-blur-sm mb-2.5">
                      <FaMapMarkedAlt className="text-xl sm:text-2xl text-white" />
                    </div>
                    <p className="font-elegant text-[10px] uppercase tracking-[0.25em] text-white/70 mb-1.5">Location</p>
                    <p className="font-elegant text-sm sm:text-base text-white leading-relaxed">
                      {address}
                    </p>
                  </div>

                  {/* Date & Time */}
                  <div className="text-center sm:text-left">
                    <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white/20 backdrop-blur-sm mb-2.5">
                      <FaCalendarAlt className="text-xl sm:text-2xl text-white" />
                    </div>
                    <p className="font-elegant text-[10px] uppercase tracking-[0.25em] text-white/70 mb-1.5">Date & Time</p>
                    <p className="font-elegant text-sm sm:text-base text-white leading-relaxed">
                      {dateTime}
                    </p>
                  </div>
                </div>

                {/* Map Button - Featured */}
                <div className="text-center">
                  <a
                    href={mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-2.5 sm:px-8 sm:py-3 text-sm sm:text-base font-semibold text-slate-900 shadow-2xl hover:bg-white/95 hover:scale-105 transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-white/50 font-elegant"
                  >
                    <FaMapMarkerAlt className="text-lg sm:text-xl" />
                    Get Directions
                  </a>
                </div>

                {/* Map Preview */}
                <div className="mt-6 sm:mt-8 rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
                  <iframe
                    src={mapEmbedUrl}
                    width="100%"
                    height="250"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Bhimavaram Location"
                    className="w-full"
                  />
                </div>

                {/* Decorative corners */}
                <div className="absolute top-3 left-3 w-8 h-8 sm:w-10 sm:h-10 border-l-2 border-t-2 border-white/30 rounded-tl-xl" />
                <div className="absolute top-3 right-3 w-8 h-8 sm:w-10 sm:h-10 border-r-2 border-t-2 border-white/30 rounded-tr-xl" />
                <div className="absolute bottom-3 left-3 w-8 h-8 sm:w-10 sm:h-10 border-l-2 border-b-2 border-white/30 rounded-bl-xl" />
                <div className="absolute bottom-3 right-3 w-8 h-8 sm:w-10 sm:h-10 border-r-2 border-b-2 border-white/30 rounded-br-xl" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Small Components ---------- */

function TimelineRow({ icon, label, value }) {
  return (
    <div className="flex gap-4">
      {/* Left timeline dot */}
      <div className="flex flex-col items-center">
        <div className="grid h-10 w-10 place-items-center rounded-2xl bg-rose-50 ring-1 ring-rose-100 text-lg">
          {icon}
        </div>
        <div className="mt-2 h-full w-px bg-gradient-to-b from-rose-200/70 to-transparent" />
      </div>

      {/* Text */}
      <div className="pt-1">
        <p className="font-elegant text-xs uppercase tracking-[0.2em] text-slate-500">
          {label}
        </p>
        <p className="font-elegant mt-1 text-sm sm:text-base text-slate-700 leading-relaxed">
          {value}
        </p>
      </div>
    </div>
  );
}

function Chip({ children }) {
  return (
    <span className="font-elegant inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-sm">
      {children}
    </span>
  );
}

<style jsx>{`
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

  @keyframes bounce {
    0%, 100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-10px);
    }
  }

  .animate-bounce {
    animation: bounce 2s infinite;
  }
`}</style>
