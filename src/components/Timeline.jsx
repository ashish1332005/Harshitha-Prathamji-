import React, { useEffect, useRef, useState } from 'react';

const EVENTS = [
  {
    id: 1,
    date: '13th Feb 2027',
    dateVenue: 'Venue: The Leela Bhartiya City, Bangalore',
    title: 'JAPANESE AFFAIR',
    subtitle: '( Carnival )',
    time: '11:00 AM Onwards',
    image: '/Carnival.png',
    description:
      'A vibrant afternoon celebration filled with fun, style, laughter, and unforgettable memories together.',
  },
  {
    id: 2,
    date: '13th Feb 2027',
    title: 'SITARON KE SANGH JASN-E-ISHQ',
    subtitle: '( Sangeet )',
    time: 'Evening 7:00 PM Onwards',
    image: '/Sangeet.png',
    description:
      'A magical evening under the stars of music, dance, and celebration cheering for the bride & groom!',
  },
  {
    id: 3,
    date: '14th Feb 2027',
    title: 'MAIKE KA PYAR',
    subtitle: '( Mayra )',
    time: '10:00 AM Onwards',
    image: '/Samdhi Milan & Varmala.png',
    description:
      'A heartwarming morning celebrating the love, warmth, and blessings of family and togetherness.',
  },
  {
    id: 4,
    date: '14th Feb 2027',
    title: 'THE BEGINNING OF THE CELEBRATION',
    subtitle: '(Baraat Swagat)',
    time: '6:15 PM',
    image: '/Baraat & Sambhela.png',
    description:
      'A grand and joyful procession filled with lively music, energetic dancing, and a warm family welcome.',
  },
  {
    id: 5,
    date: '14th Feb 2027',
    title: 'FOREVER THE FINAL FETE',
    subtitle: '( Varmala & Reception )',
    time: '7:00 PM Onwards',
    image: '/Reception.png',
    description:
      'An elegant evening to celebrate the union of two families with a gala dinner and joyous revelry.',
  },
  {
    id: 6,
    date: '15th Feb 2027',
    title: 'THE TRADITIONAL VOWS',
    subtitle: '( Phera )',
    time: 'Morning 10:00 AM',
    image: '/Pheras.png',
    description:
      'The auspicious moment where sacred vows are made for a lifetime. Witness the holy union and shower your blessings.',
  },
];

export default function Timeline() {
  const containerRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportLine = window.innerHeight * 0.8;
      const height = rect.height || 1;
      const pct = Math.max(0, Math.min(100, ((viewportLine - rect.top) / height) * 100));
      setProgress(pct);
    };

    window.addEventListener('scroll', onScroll);
    window.addEventListener('resize', onScroll);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div
      className="relative py-16 px-4 bg-[#fdf4eb] overflow-hidden select-none"
      style={{ paddingTop: '9rem' }}
    >
      {/* La Maison Doree crystal-draped curtains */}
      <img
        src="/maison/curtain-left-new-C9yBPbWK.png"
        alt=""
        className="curtain-left"
      />
      <img
        src="/maison/curtain-center-new-EwKr26ZU.png"
        alt=""
        className="curtain-center"
      />
      <img
        src="/maison/curtain-right-new-Dusl3IYi.png"
        alt=""
        className="curtain-right"
      />

      <div className="relative z-20 text-center mb-10">
        <h2 className="font-cursive text-wedding-gold-dark text-4xl mb-1">Wedding Timeline</h2>
        <div className="flex justify-center items-center mt-2 select-none">
          <img
            src="/Fleur-de-lis Divider.webp"
            alt="Fleur-de-lis Divider"
            className="w-48 h-auto object-contain"
          />
        </div>
      </div>

      <div ref={containerRef} className="relative max-w-[420px] mx-auto py-8">
        <div className="absolute left-1/2 top-8 bottom-8 w-[1px] bg-[#ddb26c] transform -translate-x-1/2 z-0" />
        <div className="absolute left-1/2 top-2 transform -translate-x-1/2 z-10 select-none pointer-events-none">
          <img
            src="/Ornamental Vertical Rule Start.webp"
            alt="Ornamental Rule Start"
            className="w-5 h-auto object-contain"
          />
        </div>
        <div className="absolute left-1/2 bottom-2 transform -translate-x-1/2 z-10 select-none pointer-events-none">
          <img
            src="/Ornamental Vertical Rule End.webp"
            alt="Ornamental Rule End"
            className="w-5 h-auto object-contain"
          />
        </div>
        <div
          className="absolute left-1/2 z-30 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-75 ease-out pointer-events-none"
          style={{ top: `${progress}%` }}
        >
          <img
            src="/flower.webp"
            alt="scrolling timeline progress marker"
            className="w-5 h-5 object-contain drop-shadow-sm"
          />
        </div>

        <div className="relative z-10 space-y-6">
          {EVENTS.map((ev, index) => {
            const showDate = index === 0 || EVENTS[index - 1].date !== ev.date;
            const isEven = index % 2 === 0;

            return (
              <React.Fragment key={ev.id}>
                {showDate && (
                  <div className="grid grid-cols-1 w-full text-center py-4 bg-[#fdf4eb] relative z-20 mt-10">
                    <span className="font-times text-[13px] tracking-[0.2em] uppercase font-bold text-wedding-gold-dark">
                      ✦ {ev.date} ✦
                    </span>
                    {ev.dateVenue && (
                      <div className="mt-1">
                        <span className="venue-note font-serif text-[11px] text-wedding-text-medium italic">
                          {ev.dateVenue}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-[1fr_auto_1fr] items-center w-full min-h-[120px] relative z-10">
                  {isEven ? (
                    <div className="flex justify-end pr-3">
                      <img
                        src={ev.image}
                        alt={ev.title}
                        className="w-24 h-24 object-contain transition-transform duration-500 hover:scale-[1.03]"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <div className="text-right pr-3 flex flex-col justify-center items-end">
                      <span className="font-cursive text-[22px] text-wedding-gold-dark leading-none">
                        {ev.time}
                      </span>
                      <h3 className="font-serif text-wedding-text-dark text-sm font-semibold mt-1 leading-snug tracking-wide max-w-[140px]">
                        {ev.title}
                      </h3>
                      {ev.subtitle && (
                        <span className="font-serif italic text-[11px] text-wedding-gold-dark font-medium">
                          {ev.subtitle}
                        </span>
                      )}
                      <p className="mt-1 text-wedding-text-light font-serif text-[10px] leading-relaxed max-w-[140px]">
                        {ev.description}
                      </p>
                    </div>
                  )}

                  <div className="flex flex-col items-center justify-center px-1 z-20">
                    {isEven ? (
                      <div className="w-2.5 h-2.5 bg-[#fdf4eb] border border-wedding-gold-dark transform rotate-45 shadow-sm" />
                    ) : (
                      <img
                        src="/flower.webp"
                        alt="timeline node marker decoration"
                        className="w-4 h-4 object-contain opacity-75"
                      />
                    )}
                  </div>

                  {isEven ? (
                    <div className="text-left pl-3 flex flex-col justify-center items-start">
                      <span className="font-cursive text-[22px] text-wedding-gold-dark leading-none">
                        {ev.time}
                      </span>
                      <h3 className="font-serif text-wedding-text-dark text-sm font-semibold mt-1 leading-snug tracking-wide max-w-[140px]">
                        {ev.title}
                      </h3>
                      {ev.subtitle && (
                        <span className="font-serif italic text-[11px] text-wedding-gold-dark font-medium">
                          {ev.subtitle}
                        </span>
                      )}
                      <p className="mt-1 text-wedding-text-light font-serif text-[10px] leading-relaxed max-w-[140px]">
                        {ev.description}
                      </p>
                    </div>
                  ) : (
                    <div className="flex justify-start pl-3">
                      <img
                        src={ev.image}
                        alt={ev.title}
                        className="w-24 h-24 object-contain transition-transform duration-500 hover:scale-[1.03]"
                        loading="lazy"
                      />
                    </div>
                  )}
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
}
