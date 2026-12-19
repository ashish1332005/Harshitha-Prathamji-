import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES = [
  {
    id: 1,
    image: '/story-1.jpg',
    chapter: '✨ 💖 ✨',
    title: 'THE FIRST SPARK',
    subtitle: 'Where eyes met, stories began, and two hearts quietly knew this was special.',
  },
  {
    id: 2,
    image: '/story-2.jpg',
    chapter: '🌊 🤍 ✨',
    title: 'SIDE BY SIDE',
    subtitle: 'Walking hand in hand, turning ordinary moments into lifelong memories.',
  },
  {
    id: 3,
    image: '/story-3.jpg',
    chapter: '🌿 ☀️ 💞',
    title: 'GROWING TOGETHER',
    subtitle: 'Laughter echoed through every step as two paths became one.',
  },
  {
    id: 4,
    image: '/story-4.jpg',
    chapter: '🖤 ✨ 🥂',
    title: 'SAILING INTO FOREVER',
    subtitle: 'Every sunset feels brighter with you right beside me.',
  },
  {
    id: 5,
    image: '/story-5.jpg',
    chapter: '🌊 💚 💫',
    title: 'CHASE THE WAVES',
    subtitle: 'Through highs and lows, our hands stay intertwined through it all.',
  },
  {
    id: 6,
    image: '/story-6.jpg',
    chapter: '💬 💞 🌹',
    title: 'QUIET PROMISES',
    subtitle: 'Conversations turned into plans, and plans turned into us.',
  },
  {
    id: 7,
    image: '/story-7.jpg',
    chapter: '👩‍❤️‍👨 💍 ✨',
    title: 'FOREVER & ALWAYS',
    subtitle: 'Ready to take the hand of my best friend and begin our endless journey together.',
  },
];

export default function StoryCarousel() {
  const [index, setIndex] = useState(0);

  const prevSlide = () => setIndex((i) => (i === 0 ? SLIDES.length - 1 : i - 1));
  const nextSlide = () => setIndex((i) => (i === SLIDES.length - 1 ? 0 : i + 1));

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i === SLIDES.length - 1 ? 0 : i + 1));
    }, 5000);
    return () => clearInterval(id);
  }, []);

  const current = SLIDES[index];

  return (
    <section className="relative py-14 px-4 bg-[#fdf4eb] flex flex-col items-center justify-center select-none overflow-hidden">
      <div className="text-center mb-6 max-w-xs mx-auto">
        <p className="font-times text-[11px] tracking-[0.25em] uppercase font-semibold text-wedding-gold-dark/80 mb-1">
          Our Story
        </p>
        <h2 className="font-times text-lg uppercase font-bold text-wedding-gold-dark tracking-wide leading-snug">
          Some Chapters Were Written By Destiny
        </h2>
      </div>

      <div className="relative w-full max-w-[340px] flex items-center justify-center my-2">
        <button
          onClick={prevSlide}
          className="absolute left-[-12px] z-30 w-9 h-9 rounded-full bg-white/90 border border-wedding-gold/40 shadow-md flex items-center justify-center text-wedding-gold-dark hover:bg-white transition-all active:scale-95 cursor-pointer"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5 stroke-[1.5]" />
        </button>

        <div className="w-full bg-white p-4 pb-5 rounded-sm shadow-[0_10px_30px_rgba(0,0,0,0.1)] border border-amber-100/60 transform rotate-[-1deg] transition-all duration-500 ease-out">
          <div className="w-full aspect-[4/5] overflow-hidden rounded-sm bg-gray-100 mb-4">
            <img
              src={current.image}
              alt={current.chapter}
              className="w-full h-full object-cover transition-all duration-700 hover:scale-105"
            />
          </div>
          <div className="text-center">
            <p className="text-2xl tracking-wide">{current.chapter}</p>
          </div>
        </div>

        <button
          onClick={nextSlide}
          className="absolute right-[-12px] z-30 w-9 h-9 rounded-full bg-white/90 border border-wedding-gold/40 shadow-md flex items-center justify-center text-wedding-gold-dark hover:bg-white transition-all active:scale-95 cursor-pointer"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5 stroke-[1.5]" />
        </button>
      </div>

      <div className="text-center mt-6 max-w-[300px] mx-auto min-h-[90px] flex flex-col items-center justify-start">
        <h3 className="font-times text-sm uppercase font-bold text-wedding-gold-dark tracking-wider mb-2">
          {current.title}
        </h3>
        <p className="font-serif italic text-wedding-text-medium text-xs leading-relaxed px-2">
          &ldquo;{current.subtitle}&rdquo;
        </p>
      </div>

      <div className="flex items-center gap-2 mt-4">
        {SLIDES.map((s, idx) => (
          <button
            key={s.id}
            onClick={() => setIndex(idx)}
            className={`transition-all duration-300 rounded-full cursor-pointer ${
              idx === index
                ? 'w-3 h-3 bg-wedding-gold-dark scale-110'
                : 'w-2 h-2 bg-wedding-gold/40 hover:bg-wedding-gold/70'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
