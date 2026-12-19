"use client";

import React, { useState, useEffect, useImperativeHandle, useRef } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Autoplay, A11y } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { motion, useReducedMotion } from 'framer-motion';
import type { CarouselHandle } from './carouselControls';

import 'swiper/css';
import 'swiper/css/effect-coverflow';

export interface CarouselItem {
  id: string | number;
  image: string;
  name: string;
  description: string;
  exploreMedia?: {
    type: "image" | "video" | "url";
    src: string;
  };
}

interface ImageCarouselProps {
  items: CarouselItem[];
}

const formatSrc = (src: string) => {
  if (!src) return "";
  if (src.startsWith("http://") || src.startsWith("https://") || src.startsWith("/")) {
    return src;
  }
  return `/${src}`;
};

const isUrlItem = (item: CarouselItem) => item.exploreMedia?.type === "url";

const getNextMediaIndex = (items: CarouselItem[], currentIndex: number, dir: number): number => {
  let nextIdx = currentIndex;
  for (let i = 0; i < items.length; i++) {
    nextIdx = (nextIdx + dir + items.length) % items.length;
    if (!isUrlItem(items[nextIdx])) {
      return nextIdx;
    }
  }
  return currentIndex;
};

const ImageCarousel = React.forwardRef<CarouselHandle, ImageCarouselProps>(({ items }, ref) => {
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const isModalOpen = selectedIndex !== null;

  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') setSelectedIndex((prev) => getNextMediaIndex(items, prev!, 1));
      if (e.key === 'ArrowLeft') setSelectedIndex((prev) => getNextMediaIndex(items, prev!, -1));
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen, items]);

  useEffect(() => {
    if (!isModalOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [isModalOpen]);

  useImperativeHandle(
    ref,
    () => ({
      next: () => {
        if (!swiperInstance) return;
        const last = items.length - 1;
        swiperInstance.slideTo(swiperInstance.activeIndex >= last ? 0 : swiperInstance.activeIndex + 1);
      },
      prev: () => {
        if (!swiperInstance) return;
        const last = items.length - 1;
        swiperInstance.slideTo(swiperInstance.activeIndex <= 0 ? last : swiperInstance.activeIndex - 1);
      },
    }),
    [swiperInstance, items.length],
  );

  if (!items || items.length === 0) {
    return <div className="text-[var(--foreground)] text-center p-10">No projects to display.</div>;
  }

  const totalModalMedia = items.filter(item => !isUrlItem(item)).length;
  const currentModalIndex = selectedIndex !== null 
    ? items.slice(0, selectedIndex).filter(item => !isUrlItem(item)).length + 1 
    : 0;

  const modalItem = selectedIndex !== null ? items[selectedIndex] : null;
  const modalSrc = modalItem ? (modalItem.exploreMedia?.src || modalItem.image) : "";
  const mediaType = modalItem ? (modalItem.exploreMedia?.type || "image") : "image";

  const activateSlide = (index: number, item: CarouselItem) => {
    if (swiperInstance?.activeIndex === index) {
      if (isUrlItem(item)) {
        window.open(formatSrc(item.exploreMedia!.src), "_blank", "noopener,noreferrer");
      } else {
        setSelectedIndex(index);
      }
    } else {
      swiperInstance?.slideTo(index);
    }
  };

  return (
    <>
      <div className="w-full glass-panel rounded-2xl p-2 sm:p-3 font-sans relative overflow-hidden border border-[var(--border-color)]">
        <Swiper
          onSwiper={setSwiperInstance}
          onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
          effect={'coverflow'}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={'auto'}
          slideToClickedSlide={true}
          spaceBetween={10} 
          coverflowEffect={{
            rotate: 20,     
            stretch: 0,     
            depth: 100,     
            modifier: 1,
            slideShadows: true,
          }}
          autoplay={reduceMotion ? false : {
            delay: 3600,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          a11y={{ enabled: true }}
          modules={[EffectCoverflow, Autoplay, A11y]}
          className="w-full pt-[30px] pb-[35px] md:pt-[40px] md:pb-[45px]"
        >
          {items.map((item, index) => (
            <SwiperSlide 
              key={item.id} 
              role="button"
              tabIndex={0}
              aria-label={isUrlItem(item) ? `Open ${item.name} in a new tab` : `Open ${item.name} preview`}
              onClick={() => activateSlide(index, item)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  activateSlide(index, item);
                }
              }}
              className="!w-[min(68vw,240px)] aspect-[5/6] sm:!w-[280px] sm:!h-[336px] md:!w-[300px] md:!h-[360px] lg:!w-[320px] lg:!h-[384px] px-2 overflow-visible group/slide cursor-pointer"
            >
              <div className="relative w-full h-full rounded-xl overflow-hidden shadow-xl bg-[var(--glass-background)] border border-[var(--border-color)]">
                <Image
                  src={formatSrc(item.image)}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 68vw, 320px"
                  className="object-cover transition-transform duration-700 ease-in-out group-hover/slide:scale-110 p-1 rounded-xl"
                />
                
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-95 md:opacity-80 group-hover/slide:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ backgroundImage: 'linear-gradient(180deg, transparent 0%, var(--carousel-overlay) 45%, var(--carousel-overlay-strong) 100%)' }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 transform translate-x-[-100%] group-hover/slide:translate-x-[100%] transition-transform duration-1000 ease-out pointer-events-none"
                  style={{ backgroundImage: 'linear-gradient(135deg, transparent 0%, rgba(255,255,255,0.08) 50%, transparent 100%)' }}
                />

                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5 pb-10 md:pb-12 translate-y-2 md:translate-y-4 group-hover/slide:translate-y-0 transition-transform duration-500 ease-out pointer-events-none">
                  <span className="text-[9px] md:text-[10px] font-mono tracking-widest text-[#F2D98B] uppercase bg-black/40 backdrop-blur-sm px-2 py-0.5 rounded-full inline-block mb-1.5">
                    {item.exploreMedia?.type === "url" ? "Live Site" : "Project"}
                  </span>
                  <h3 className="text-lg md:text-xl font-bold text-white drop-shadow-lg leading-tight break-words">
                    {item.name}
                  </h3>
                  <p className="text-[11px] md:text-xs text-white/80 mt-1.5 md:mt-2 opacity-100 md:opacity-0 group-hover/slide:opacity-100 transition-opacity duration-500 delay-75 line-clamp-3 md:line-clamp-4">
                    {item.description}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="absolute bottom-6 left-0 right-0 flex justify-center items-center w-full z-20 pointer-events-auto">
          <div className="bg-[var(--glass)] backdrop-blur-md px-2 py-1.5 sm:px-3 sm:py-2 rounded-full border border-[var(--border-color)] flex items-center shadow-[var(--shadow-card)] max-w-full">
            <div className="relative flex flex-wrap items-center justify-center" style={{ gap: '4px' }}>
              
              {items.map((item, i) => (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => swiperInstance?.slideTo(i)}
                  className="flex h-11 w-11 items-center justify-center cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={i === activeIndex}
                >
                  <motion.span
                    initial={false}
                    animate={{ 
                      width: i === activeIndex ? 24 : 8,
                      backgroundColor: i === activeIndex ? 'var(--carousel-dot-active)' : 'var(--carousel-dot-inactive)'
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="block h-2 rounded-full"
                  />
                </motion.button>
              ))}

            </div>
          </div>
        </div>
      </div>

      {selectedIndex !== null && modalItem && (
        <div 
          role="dialog"
          aria-modal="true"
          aria-label={modalItem.name}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 md:p-10 cursor-zoom-out select-none"
          onClick={() => setSelectedIndex(null)}
        >
          <div className="relative max-w-7xl w-full h-full flex items-center justify-center">
            
            <button 
              ref={closeButtonRef}
              type="button"
              className="absolute top-2 right-2 md:top-6 md:right-6 text-white/65 hover:text-[var(--brand-gold-light)] text-5xl w-12 h-12 flex items-center justify-center z-[10000] transition-colors cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close media viewer"
            >
              &times;
            </button>

            {totalModalMedia > 1 && (
              <button
                type="button"
                aria-label="Previous media"
                className="absolute left-0 md:left-4 grid h-12 w-12 place-items-center text-white/65 hover:text-white z-[10000] transition-colors cursor-pointer group rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:h-14 md:w-14"
                onClick={(e) => {
                  e.stopPropagation(); 
                  setSelectedIndex((prev) => getNextMediaIndex(items, prev!, -1));
                }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-10 h-10 md:w-14 md:h-14 group-hover:-translate-x-1 transition-transform">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
              </button>
            )}

            <div className="relative w-full max-h-full flex flex-col items-center justify-center">
              {mediaType === "video" ? (
                <video
                  src={formatSrc(modalSrc)}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  className="max-w-full max-h-[72dvh] md:max-h-[82dvh] rounded-lg shadow-2xl cursor-default"
                  onClick={(e) => e.stopPropagation()} 
                />
              ) : (
                <div
                  className="relative w-[min(92vw,1100px)] h-[72dvh] md:h-[82dvh] cursor-default"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Image
                    src={formatSrc(modalSrc)}
                    alt={modalItem.name}
                    fill
                    sizes="92vw"
                    className="object-contain rounded-lg shadow-2xl"
                  />
                </div>
              )}

              {totalModalMedia > 0 && (
                <p className="text-white/60 font-mono text-xs mt-4 tracking-widest">
                  {currentModalIndex} / {totalModalMedia}
                </p>
              )}
            </div>

            {totalModalMedia > 1 && (
              <button
                type="button"
                aria-label="Next media"
                className="absolute right-0 md:right-4 grid h-12 w-12 place-items-center text-white/65 hover:text-white z-[10000] transition-colors cursor-pointer group rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:h-14 md:w-14"
                onClick={(e) => {
                  e.stopPropagation(); 
                  setSelectedIndex((prev) => getNextMediaIndex(items, prev!, 1));
                }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-10 h-10 md:w-14 md:h-14 group-hover:translate-x-1 transition-transform">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
});

ImageCarousel.displayName = "ImageCarousel";

export default ImageCarousel;