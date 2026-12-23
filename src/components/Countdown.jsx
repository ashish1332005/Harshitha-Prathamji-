import React, { useEffect, useState } from 'react';

export default function Countdown() {
  const targetTime = new Date('2027-02-15T10:00:00+05:30').getTime();
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isCompleted: false,
  });

  useEffect(() => {
    const update = () => {
      const now = new Date().getTime();
      const diff = targetTime - now;
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isCompleted: true });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
        isCompleted: false,
      });
    };

    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, [targetTime]);

  const pad = (val) => val.toString().padStart(2, '0');

  return (
    <div
      className="relative flex flex-col items-center justify-center px-6 bg-[#fdf4eb] overflow-hidden"
      style={{ paddingTop: '5.5rem', paddingBottom: '5.5rem', minHeight: '280px' }}
    >
      <img
        src="/maison/column-left-Deau9Trj.png"
        alt=""
        className="pillar-left"
      />
      <img
        src="/maison/column-right-Dq5wy1M7.png"
        alt=""
        className="pillar-right"
      />
      <div className="relative z-10 flex flex-col items-center justify-center w-full">
        <h2 className="font-cursive text-wedding-gold-dark text-4xl text-center mb-1 drop-shadow-sm select-none">
          The Celebration Begins
        </h2>
        <div className="flex justify-center items-center mt-2 mb-6 select-none pointer-events-none">
          <img src="/Filigree Emblem.webp" alt="Filigree Emblem" className="w-32 h-auto object-contain" />
        </div>

        {timeLeft.isCompleted ? (
          <div className="font-serif text-xl text-wedding-gold-dark font-medium tracking-wide animate-pulse select-none">
            The Wedding Ceremony Has Begun! 🎉
          </div>
        ) : (
          <div className="flex items-center justify-center select-none">
            <div className="flex flex-col items-center mx-2">
              <span className="font-times text-4xl font-light tracking-wider tabular-nums leading-none animate-gold-shimmer select-none">
                {pad(timeLeft.days)}
              </span>
              <span className="mt-2 text-wedding-text-light font-times text-[10px] tracking-widest uppercase font-medium">
                Days
              </span>
            </div>
            <span className="font-serif text-3xl font-light -mt-4 select-none animate-gold-shimmer">:</span>
            <div className="flex flex-col items-center mx-2">
              <span className="font-times text-4xl font-light tracking-wider tabular-nums leading-none animate-gold-shimmer select-none">
                {pad(timeLeft.hours)}
              </span>
              <span className="mt-2 text-wedding-text-light font-times text-[10px] tracking-widest uppercase font-medium">
                Hours
              </span>
            </div>
            <span className="font-serif text-3xl font-light -mt-4 select-none animate-gold-shimmer">:</span>
            <div className="flex flex-col items-center mx-2">
              <span className="font-times text-4xl font-light tracking-wider tabular-nums leading-none animate-gold-shimmer select-none">
                {pad(timeLeft.minutes)}
              </span>
              <span className="mt-2 text-wedding-text-light font-times text-[10px] tracking-widest uppercase font-medium">
                Minutes
              </span>
            </div>
            <span className="font-serif text-3xl font-light -mt-4 select-none animate-gold-shimmer">:</span>
            <div className="flex flex-col items-center mx-2">
              <span className="font-times text-4xl font-light tracking-wider tabular-nums leading-none animate-gold-shimmer select-none">
                {pad(timeLeft.seconds)}
              </span>
              <span className="mt-2 text-wedding-text-light font-times text-[10px] tracking-widest uppercase font-medium">
                Seconds
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
