import React, { useRef, useState } from 'react';
import { ChevronDown, Phone, Volume2, VolumeX } from 'lucide-react';
import ScratchCard from './components/ScratchCard.jsx';
import Countdown from './components/Countdown.jsx';
import Timeline from './components/Timeline.jsx';
import StoryCarousel from './components/StoryCarousel.jsx';

const RSVP_CONTACTS = [
  { name: 'Manoj Katariya', phone: '98453 51477', tel: '+919845351477' },
  { name: 'Sunil Katariya', phone: '98459 61283', tel: '+919845961283' },
  { name: 'Sandeep Baradia', phone: '9449648470', tel: '+919449648470' },
];

export default function App() {
  const [stage, setStage] = useState('intro');
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [showCover, setShowCover] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);
  const [inviteMounted, setInviteMounted] = useState(false);
  const [introFading, setIntroFading] = useState(false);

  const videoRef = useRef(null);
  const audioRef = useRef(null);
  const introFinishedRef = useRef(false);
  const fallbackTimerRef = useRef(null);

  const finishIntro = () => {
    if (introFinishedRef.current) return;
    introFinishedRef.current = true;
    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    setInviteMounted(true);
    setHeroVisible(true);
    setIntroFading(true);
    window.scrollTo(0, 0);
    setTimeout(() => {
      setStage('invite');
    }, 650);
  };

  const handleOpenInvite = () => {
    if (audioRef.current) {
      audioRef.current.play().catch(() => {});
    }
    if (videoRef.current) {
      videoRef.current
        .play()
        .then(() => {
          const dur = videoRef.current?.duration;
          const waitMs =
            Number.isFinite(dur) && dur > 0 ? Math.round(dur * 1000) + 500 : 12000;
          if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
          fallbackTimerRef.current = setTimeout(() => {
            finishIntro();
          }, waitMs);
        })
        .catch(() => {
          finishIntro();
        });
    } else {
      finishIntro();
    }
  };

  const handleVideoPlaying = () => {
    setVideoPlaying(true);
    setTimeout(() => {
      setShowCover(false);
    }, 150);
  };

  const handleVideoTimeUpdate = () => {
    const vid = videoRef.current;
    if (!vid || introFinishedRef.current) return;
    if (vid.duration && vid.duration > 0 && vid.currentTime >= vid.duration - 0.15) {
      finishIntro();
    }
  };

  const handleVideoPause = () => {
    const vid = videoRef.current;
    if (!vid || introFinishedRef.current) return;
    if (vid.duration && vid.duration > 0 && vid.currentTime >= vid.duration - 0.5) {
      finishIntro();
    }
  };

  const handleVideoEnded = () => {
    finishIntro();
  };

  const scrollToScratch = () => {
    const el = document.getElementById('scratch-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !audioRef.current.muted;
      setIsMuted(audioRef.current.muted);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#dfd3c3] flex justify-center items-start selection:bg-wedding-gold-light">
      <audio ref={audioRef} src="/Song.mp3" loop preload="auto" />

      <div className="w-full max-w-[450px] min-h-screen bg-[#fdf4eb] text-wedding-text-dark font-serif relative flex flex-col shadow-[0_0_50px_rgba(0,0,0,0.15)] overflow-x-hidden">
        {/* Intro Cover & Opening Video */}
        {stage === 'intro' && (
          <div
            className={`fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-[450px] h-[100dvh] z-50 bg-[#fdf4eb] flex items-center justify-center overflow-hidden transition-opacity duration-700 ease-in-out ${
              introFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
            style={{ touchAction: 'none' }}
          >
            <video
              ref={videoRef}
              src="/Front Page Opening.mp4"
              poster="/opening-poster.jpg"
              className="w-full h-full object-cover"
              playsInline
              webkit-playsinline="true"
              muted
              preload="auto"
              onPlaying={handleVideoPlaying}
              onTimeUpdate={handleVideoTimeUpdate}
              onPause={handleVideoPause}
              onEnded={handleVideoEnded}
            />

            {videoPlaying && (
              <button
                onClick={toggleMute}
                className="absolute bottom-6 right-6 z-50 p-3 bg-black/40 hover:bg-black/60 border border-white/20 text-white rounded-full backdrop-blur-md transition-all duration-300"
                aria-label={isMuted ? 'Unmute music' : 'Mute music'}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            )}

            {showCover && (
              <div
                onClick={handleOpenInvite}
                className={`absolute inset-0 z-40 bg-[#fdf4eb] bg-cover bg-center cursor-pointer select-none flex flex-col items-center justify-center px-4 transition-opacity duration-700 ${
                  videoPlaying ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}
                style={{ backgroundImage: "url('/opening-poster.jpg')" }}
                title="Click to Open Invitation"
              >
                <div className="mt-56 text-center">
                  <p className="font-cursive text-lg text-[#8a6d4b] drop-shadow-sm tracking-wide">
                    Tap to Open
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Main Invitation */}
        {(stage === 'invite' || inviteMounted) && (
          <div className="w-full overflow-hidden bg-[#fdf4eb]">
            {/* Hero Section */}
            <section className="relative h-[100dvh] w-full flex flex-col items-center justify-start pt-16 text-center select-none overflow-hidden bg-[#fdf4eb]">
              <div className="absolute inset-0 w-full h-full z-0 bg-[#fdf4eb]">
                <video
                  src="/hero-bg-video.mp4"
                  className="w-full h-full object-cover select-none pointer-events-none"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                />
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-44 bg-gradient-to-t from-[#fdf4eb] via-[#fdf4eb]/90 to-transparent pointer-events-none z-10" />
              <div className="absolute bottom-0 left-0 right-0 h-4 bg-[#fdf4eb] pointer-events-none z-10" />

              <img
                src="/Left Flowers.webp"
                alt="Left Flowers Decorative"
                className="absolute bottom-0 left-0 w-36 h-auto pointer-events-none select-none z-20 origin-bottom-left animate-sway-left"
              />
              <img
                src="/Right Flowers.webp"
                alt="Right Flowers Decorative"
                className="absolute bottom-0 right-0 w-36 h-auto pointer-events-none select-none z-20 origin-bottom-right animate-sway-right"
              />

              <div
                className={`relative z-20 px-4 w-full max-w-sm mx-auto flex flex-col items-center transition-all duration-1000 ease-out ${
                  heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                <span className="font-serif text-base italic text-wedding-text-medium tracking-wide mb-2 drop-shadow-md">
                  Welcome to the
                </span>
                <h2 className="font-cursive text-4xl text-wedding-gold-dark leading-tight drop-shadow-sm mb-3">
                  Wedding Ceremony
                </h2>
                <div className="flex items-center justify-center gap-3 w-full max-w-[200px] mb-5">
                  <div className="h-[1px] bg-gradient-to-r from-transparent via-wedding-gold-dark/40 to-wedding-gold-dark/40 flex-grow" />
                  <span className="text-wedding-text-medium font-serif italic text-sm drop-shadow-sm">
                    of
                  </span>
                  <div className="h-[1px] bg-gradient-to-l from-transparent via-wedding-gold-dark/40 to-wedding-gold-dark/40 flex-grow" />
                </div>
                <div
                  className="flex items-baseline justify-center select-text"
                  style={{ gap: '0.55rem', whiteSpace: 'nowrap' }}
                >
                  <h1
                    className="font-cursive text-wedding-gold-dark leading-none drop-shadow-md"
                    style={{ fontSize: '2.35rem' }}
                  >
                    Harshitha
                  </h1>
                  <span
                    className="font-cursive text-wedding-gold-dark/80 leading-none drop-shadow-sm"
                    style={{ fontSize: '1.75rem' }}
                  >
                    &amp;
                  </span>
                  <h1
                    className="font-cursive text-wedding-gold-dark leading-none drop-shadow-md"
                    style={{ fontSize: '2.35rem' }}
                  >
                    Prathamji
                  </h1>
                </div>
              </div>

              <button
                onClick={scrollToScratch}
                className="absolute bottom-8 z-30 flex flex-col items-center gap-1 transition-all cursor-pointer group"
              >
                <span className="font-serif italic text-base text-wedding-gold-dark tracking-wide select-none">
                  Scroll down
                </span>
                <ChevronDown className="w-5 h-5 animate-bounce-slow text-wedding-gold-dark" />
              </button>
            </section>

            {/* Scratch Date Section */}
            <section
              id="scratch-section"
              className="py-12 px-4 flex flex-col items-center justify-center bg-[#fdf4eb] scroll-mt-0"
            >
              <h2 className="font-cursive text-wedding-gold-dark text-4xl text-center mb-1 drop-shadow-sm">
                The Date
              </h2>
              <p className="font-serif text-wedding-text-medium text-sm text-center mb-10 tracking-wider">
                ✦ Scratch to reveal the date ✦
              </p>
              <div className="grid grid-cols-3 gap-5 max-w-[380px] mx-auto items-center justify-center">
                <ScratchCard revealValue="15" label="Day" id="day-card" />
                <ScratchCard revealValue="February" label="Month" id="month-card" />
                <ScratchCard revealValue="2027" label="Year" id="year-card" />
              </div>
            </section>

            {/* Greeting / Invitation Card Section */}
            <section
              className="relative w-full aspect-[899/1748] px-10 flex flex-col items-center justify-center gap-7 overflow-hidden bg-[#fdf4eb] bg-cover bg-center select-none"
              style={{ backgroundImage: "url('/Greeting.png')" }}
            >
              <div className="relative z-10 flex flex-col items-center text-center">
                <img
                  src="/Ganesh Ji.png"
                  alt="Ganesh Ji"
                  className="w-10 h-10 object-contain mb-1"
                />
                <p className="font-serif text-[9px] tracking-[0.15em] uppercase text-wedding-gold-dark font-medium mb-3">
                  || Om Shree Ganeshay Namah ||
                </p>
                <p className="font-times text-[10px] tracking-[0.2em] uppercase font-semibold text-wedding-text-medium max-w-[250px] leading-relaxed">
                  KATARIYA FAMILY INVITES YOU TO THE WEDDING CEREMONY OF
                </p>
              </div>

              <div className="relative z-10 space-y-4 text-wedding-text-dark font-serif w-full text-center">
                <div className="space-y-0.5">
                  <h3 className="font-cursive text-wedding-gold-dark text-4xl font-medium tracking-wide">
                    Harshitha
                  </h3>
                  <p className="text-[11px] text-wedding-text-medium px-2 leading-relaxed max-w-[260px] mx-auto">
                    G/D of Lt. Smt. Suraj Bai &amp; Lt. Shri. Madanlalji Katariya
                  </p>
                  <p className="text-[11px] text-wedding-text-medium font-medium leading-relaxed max-w-[260px] mx-auto">
                    D/O Suman &amp; Rajesh Katariya
                  </p>
                </div>

                <div className="flex items-center justify-center py-0.5">
                  <div className="w-8 h-[1px] bg-wedding-gold/40" />
                  <span className="font-cursive text-2xl text-wedding-gold-dark/80 px-4">Weds</span>
                  <div className="w-8 h-[1px] bg-wedding-gold/40" />
                </div>

                <div className="space-y-0.5">
                  <h3 className="font-cursive text-wedding-gold-dark text-4xl font-medium tracking-wide">
                    Prathamji
                  </h3>
                  <p className="text-[11px] text-wedding-text-medium px-2 leading-relaxed max-w-[260px] mx-auto">
                    G/S of Smt. Geetha Devi &amp; Late Shri. Laduramji Dungarwal
                  </p>
                  <p className="text-[11px] text-wedding-text-medium px-2 leading-relaxed max-w-[260px] mx-auto">
                    G/S of Smt. Kiran Kanwarji &amp; Shri Sumerchandji Dungarwal
                  </p>
                  <p className="text-[11px] text-wedding-text-medium font-medium leading-relaxed max-w-[260px] mx-auto">
                    S/O Smt. Urmila Devi &amp; Shri. Anilji Dungarwal
                  </p>
                </div>
              </div>

              <div className="relative z-10 w-full flex justify-center text-center">
                <p className="font-serif italic text-wedding-text-medium text-[11px] leading-relaxed max-w-[265px] px-2">
                  With joyful hearts and blessings of our families, we cordially invite you to
                  celebrate the union of love and togetherness.
                </p>
              </div>
            </section>

            {/* Timeline Section */}
            <section>
              <Timeline />
            </section>

            {/* Countdown Section */}
            <section className="py-8 bg-[#fdf4eb]">
              <Countdown />
            </section>

            {/* Venue Section */}
            <section className="relative py-20 px-4 bg-[#fdf4eb] flex flex-col items-center justify-center overflow-hidden">
              <img
                src="/Right Flower 1.webp"
                alt="Top Right Flower Decoration"
                className="absolute top-[-12px] right-[-24px] w-44 h-auto pointer-events-none select-none z-10 animate-tilt-zoom-right"
              />

              <h2 className="font-cursive text-wedding-gold-dark text-4xl text-center mb-1 relative z-20">
                Venue
              </h2>
              <div className="flex justify-center items-center mt-2 mb-3 select-none pointer-events-none relative z-20">
                <img
                  src="/Filigree Emblem.webp"
                  alt="Filigree Emblem"
                  className="w-28 h-auto object-contain"
                />
              </div>

              <div className="text-center mb-8 max-w-[320px] mx-auto select-text relative z-20">
                <span className="font-times text-xs tracking-[0.2em] uppercase font-semibold text-wedding-gold-dark">
                  Bangalore
                </span>
                <h3 className="font-serif text-wedding-text-dark text-xl font-semibold mt-2 mb-1">
                  Leela Bharatiya City
                </h3>
              </div>

              {/* QR Code Scanner (clean, no box) */}
              <div className="relative z-20 flex flex-col items-center">
                <img
                  src="/location-qr.jpg"
                  alt="Scan for Location"
                  className="qr-image-bare"
                />
                <p className="font-times text-xs tracking-[0.2em] uppercase font-semibold text-wedding-gold-dark mt-4">
                  Scan for Location
                </p>
              </div>
            </section>

            {/* With Love & Blessings Section */}
            <section className="relative py-6 px-6 bg-[#fdf4eb] flex flex-col items-center justify-center">
              <div
                className="relative w-full max-w-[420px] aspect-[1024/1536] bg-cover bg-center flex flex-col items-center justify-center px-10 select-none"
                style={{ backgroundImage: "url('/Round Corner Frame.png')" }}
              >
                <img
                  src="/Left Flower 2.webp"
                  alt="Top Left Flower Decoration"
                  className="absolute top-[-28px] left-[-28px] w-52 h-auto pointer-events-none select-none z-30 animate-simple-zoom"
                />
                <img
                  src="/Right Flower 2.webp"
                  alt="Bottom Right Flower Decoration"
                  className="absolute bottom-[-28px] right-[-28px] w-52 h-auto pointer-events-none select-none z-30 animate-simple-zoom"
                />

                <div className="relative z-10 text-center">
                  <h2 className="font-cursive text-wedding-gold-dark text-4xl mb-1">
                    With Love &amp; Blessings
                  </h2>
                  <div className="flex justify-center items-center mt-2 mb-4 select-none pointer-events-none">
                    <img
                      src="/Filigree Emblem.webp"
                      alt="Filigree Emblem Separator"
                      className="w-24 h-auto object-contain"
                    />
                  </div>
                </div>

                <div className="relative z-10 space-y-5 text-center select-text">
                  <div className="space-y-0.5">
                    <h4 className="font-times text-[10px] tracking-[0.25em] uppercase font-bold text-wedding-gold-dark/90">
                      Warm Regards
                    </h4>
                    <p className="font-serif text-wedding-text-dark text-xs leading-relaxed max-w-[240px] mx-auto font-medium">
                      Katariya Family
                    </p>
                  </div>

                  <div className="space-y-0.5">
                    <h4 className="font-times text-[10px] tracking-[0.25em] uppercase font-bold text-wedding-gold-dark/90">
                      Sharing Our Joy
                    </h4>
                    <p className="font-serif text-wedding-text-dark text-xs leading-relaxed max-w-[240px] mx-auto font-medium">
                      Cousins &amp; Friends
                    </p>
                  </div>

                  <div className="space-y-0.5">
                    <h4 className="font-times text-[10px] tracking-[0.25em] uppercase font-bold text-wedding-gold-dark/90">
                      Special Thanks
                    </h4>
                    <p className="font-serif text-wedding-text-dark text-xs leading-relaxed max-w-[240px] mx-auto">
                      All Relatives &amp; Friends
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* RSVP Section */}
            <section className="relative py-10 px-6 bg-[#fdf4eb] flex flex-col items-center justify-center">
              <div className="text-center mb-4">
                <h2 className="font-cursive text-wedding-gold-dark text-4xl mb-1">RSVP</h2>
                <div className="flex justify-center items-center mt-2 select-none pointer-events-none">
                  <img
                    src="/Filigree Emblem.webp"
                    alt="Filigree Emblem"
                    className="w-24 h-auto object-contain"
                  />
                </div>
              </div>

              <div className="rsvp-list">
                {RSVP_CONTACTS.map((person) => (
                  <div key={person.tel} className="rsvp-item">
                    <span className="font-serif text-wedding-text-dark text-base font-semibold tracking-wide">
                      {person.name}
                    </span>
                    <a
                      href={`tel:${person.tel}`}
                      className="flex items-center justify-center gap-1.5 font-sans text-xs font-medium text-wedding-gold-dark hover:text-wedding-gold transition-colors mt-0.5"
                    >
                      <Phone className="w-3 h-3" />
                      {person.phone}
                    </a>
                  </div>
                ))}
              </div>
            </section>

            {/* Our Story Carousel */}
            <StoryCarousel />

            {/* Footer */}
            <footer className="relative bg-[#fdf4eb] overflow-hidden select-none">
              <div className="relative flex flex-col items-center justify-center text-center py-12 px-10 z-10">
                <img
                  src="/Left Flowers.webp"
                  alt="Left Flower Decoration"
                  className="absolute bottom-0 left-[-10px] w-40 h-auto pointer-events-none select-none z-20 animate-sway-left origin-bottom-left"
                />
                <img
                  src="/Right Flowers.webp"
                  alt="Right Flower Decoration"
                  className="absolute bottom-0 right-[-10px] w-40 h-auto pointer-events-none select-none z-20 animate-sway-right origin-bottom-right"
                />

                <h2 className="font-cursive text-wedding-gold-dark text-4xl mb-3 relative z-10">
                  Hope to see you there!
                </h2>
                <div className="flex justify-center mb-4 pointer-events-none relative z-10">
                  <img
                    src="/Filigree Emblem.webp"
                    alt="Filigree Emblem"
                    className="w-24 h-auto object-contain"
                  />
                </div>
                <p className="font-sans text-[10px] text-wedding-text-light tracking-widest uppercase relative z-10">
                  Event Conceptualised by
                </p>
                <p className="font-times text-xs text-wedding-gold-dark tracking-[0.2em] uppercase font-bold mt-0.5 mb-3 relative z-10">
                  RAKS ENTERTAINMENT
                </p>
                <p className="font-sans text-[10px] text-wedding-text-light tracking-widest uppercase relative z-10">
                  Designed with love by
                </p>
                <a
                  href="https://wa.me/919950501350"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-cursive text-wedding-gold-dark text-xl mt-0.5 hover:text-wedding-gold transition-colors relative z-10"
                >
                  Bee Creatives
                </a>
                <a
                  href="tel:+919950501350"
                  className="font-sans text-[11px] text-wedding-text-medium tracking-wider mt-0.5 hover:text-wedding-gold-dark transition-colors relative z-10"
                >
                  99505 01350
                </a>
              </div>
            </footer>
          </div>
        )}

        {/* Floating Music Toggle */}
        {stage === 'invite' && (
          <button
            onClick={toggleMute}
            className="fixed bottom-5 right-5 z-[9999] p-3 bg-wedding-gold/80 hover:bg-wedding-gold border border-wedding-gold-dark/30 text-white rounded-full shadow-lg backdrop-blur-md transition-all duration-300"
            aria-label={isMuted ? 'Unmute music' : 'Mute music'}
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
        )}
      </div>
    </div>
  );
}
