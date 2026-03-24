"use client";

import { useRef, useCallback, useEffect } from "react";
import { sitetext } from "@/lib/sitetext";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5 mb-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={`material-symbols-outlined text-xl ${
            i < rating ? "text-amber-400" : "text-slate-200"
          }`}
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          star
        </span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const reviews = sitetext.testimonials.reviews;
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = useCallback(() => {
    if (scrollContainerRef.current) {
      const cardWidth = scrollContainerRef.current.children[0]?.clientWidth || 0;
      scrollContainerRef.current.scrollBy({ left: -(cardWidth + 32), behavior: "smooth" });
    }
  }, []);

  const scrollRight = useCallback(() => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      const cardWidth = scrollContainerRef.current.children[0]?.clientWidth || 0;
      
      // If we are at the end, rewind to start. Otherwise, scroll right.
      if (Math.ceil(scrollLeft + clientWidth) >= scrollWidth) {
        scrollContainerRef.current.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        scrollContainerRef.current.scrollBy({ left: cardWidth + 32, behavior: "smooth" });
      }
    }
  }, []);

  // Auto-scroll every 5 seconds
  useEffect(() => {
    const handle = setInterval(scrollRight, 5000);
    return () => clearInterval(handle);
  }, [scrollRight]);

  return (
    <section id="testimonials" className="py-24 px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-headline text-5xl text-primary mb-4">
            {sitetext.testimonials.heading}
          </h2>
          <p className="text-on-surface-variant text-lg max-w-xl mx-auto leading-relaxed">
            {sitetext.testimonials.subheading}
          </p>
        </div>

        {/* Scrolling Container */}
        <div className="relative group">
          <div
            ref={scrollContainerRef}
            className="flex gap-8 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-8"
            style={{ msOverflowStyle: "none", scrollbarWidth: "none" }}
          >
            {reviews.map((review, i) => (
              <div
                key={`${review.name}-${i}`}
                className="w-[85vw] md:w-[calc(33.333%-1.33rem)] shrink-0 snap-start bg-surface-container-low rounded-2xl p-8 shadow-sm border border-[#c1c6d7]/15 flex flex-col"
              >
                {/* Google G badge */}
                <div className="flex items-center justify-between mb-4">
                  <StarRating rating={review.rating} />
                  <svg className="w-6 h-6 flex-shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                </div>

                {/* Quote */}
                <blockquote className="text-on-surface-variant leading-relaxed italic flex-1 mb-6">
                  &ldquo;{review.text}&rdquo;
                </blockquote>

                {/* Reviewer */}
                <div className="flex items-center gap-3 pt-4 border-t border-[#c1c6d7]/20">
                  <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-primary font-bold text-sm flex-shrink-0">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-on-surface text-sm">{review.name}</p>
                    <p className="text-on-surface-variant text-xs">{review.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Controls */}
          {reviews.length > 3 && (
            <div className="flex justify-center gap-4 mt-8">
              <button
                onClick={scrollLeft}
                className="w-12 h-12 rounded-full border border-[#c1c6d7]/30 flex items-center justify-center text-primary hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm"
                aria-label="Previous reviews"
              >
                <span className="material-symbols-outlined">arrow_left_alt</span>
              </button>
              <button
                onClick={scrollRight}
                className="w-12 h-12 rounded-full border border-[#c1c6d7]/30 flex items-center justify-center text-primary hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm"
                aria-label="Next reviews"
              >
                <span className="material-symbols-outlined">arrow_right_alt</span>
              </button>
            </div>
          )}
        </div>

        {/* Google reviews link */}
        <div className="text-center mt-12">
          <a
            href={sitetext.testimonials.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary font-bold hover:underline py-2"
          >
            <span className="material-symbols-outlined text-lg">open_in_new</span>
            {sitetext.testimonials.googleReviewsText}
          </a>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}} />
    </section>
  );
}
