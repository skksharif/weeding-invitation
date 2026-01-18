// src/components/subcomponents/CountdownSection.jsx

import { TimeBox } from './TimeBox';

export function CountdownSection({ countdown }) {
  if (countdown.valid) {
    return countdown.done ? (
      <div className="text-center">
        <p className="inline-flex items-center gap-2 rounded-full bg-[#6B1B2A] px-4 sm:px-5 py-2 text-xs sm:text-sm md:text-base font-medium text-[#FFF7E6] shadow">
          It's wedding time ✨
        </p>
      </div>
    ) : (
      <div className="grid grid-cols-4 gap-2 sm:gap-3 md:gap-4 max-w-xl mx-auto">
        <TimeBox label="Days" value={countdown.days} />
        <TimeBox label="Hours" value={countdown.hours} />
        <TimeBox label="Minutes" value={countdown.minutes} />
        <TimeBox label="Seconds" value={countdown.seconds} />
      </div>
    );
  }

  return (
    <div className="text-center">
      <p className="inline-flex items-center gap-2 rounded-full bg-[#3d1e1e]/10 px-4 sm:px-5 py-2 text-xs sm:text-sm md:text-base font-medium text-[#3d1e1e]">
        Countdown will appear once date is set
      </p>
    </div>
  );
}
