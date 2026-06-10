import { Play } from "lucide-react";

import { useEffect, useRef, useState } from "react";
import projectVideo from "../assets/video.mp4";

const Philosophy = () => {
  const previewVideoRef = useRef(null);
  const modalVideoRef = useRef(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  useEffect(() => {
    const video = previewVideoRef.current;

    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      {
        threshold: 0.5,
      }
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!isVideoModalOpen) return;

    const video = modalVideoRef.current;
    video?.play().catch(() => {});

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsVideoModalOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      video?.pause();
    };
  }, [isVideoModalOpen]);

  const openVideoModal = () => {
    previewVideoRef.current?.pause();
    setIsVideoModalOpen(true);
  };

  const closeVideoModal = () => {
    setIsVideoModalOpen(false);
  };

  return (
    <>
      <section
        id="philosophy"
        className="bg-cream min-h-auto pt-28 pb-20 md:py-28 flex items-center justify-center"
      >
        <div className="section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 ml-4 mr-4 gap-2 lg:gap-2 items-center">
            {/* Left Content */}
            <div className="space-y-12 ">
              <h2 className="font-serif ml-4 md:ml-10 lg:mr-10 lg:ml-6  text-5xl lg:text-7xl font-medium text-charcoal">
                Our Philosophy
              </h2>

              <p className="text-muted ml-4 md:ml-10 lg:mr-10 lg:ml-6 text-xl leading-relaxed font-light max-w-md">
                We believe that every space tells a story. At Aura Elevate, we
                craft interiors that reflect the soul of those who inhabit them
                -- blending timeless elegance with contemporary sensibility.
                Each project is a dialogue between form and feeling, light and
                texture, restraint and warmth.
              </p>

              <button
                type="button"
                onClick={openVideoModal}
                className="inline-flex md:ml-50 ml-4  items-center gap-2 text-[11px] tracking-[0.25em] uppercase font-light text-charcoal hover:opacity-70 transition-opacity"
              >
                View Video
                <span>&rarr;</span>
              </button>
            </div>

            {/* Right Video */}
            <div className="relative lg:mr-12">
              <video
                ref={previewVideoRef}
                className="w-full md:w-180 md:ml-8 aspect-2.5/3 md:aspect-5/3 lg:aspect-4/3 object-cover rounded-4xl"
               //muted
               autoPlay
                playsInline
                loop
                preload="metadata"
                aria-label="Project video preview"
              >
                <source src={projectVideo} type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              <button
                type="button"
                onClick={openVideoModal}
                className="absolute inset-0 flex items-center justify-center cursor-pointer"
                aria-label="Open fullscreen video"
              >
                <span className="w-16 h-16 md:w-20 md:h-20  flex items-center justify-center   transition-colors">
                  <svg
                    width="20"
                    height="24"
                    viewBox="0 0 20 24"
                    fill="white"
                    className="ml-1"
                    aria-hidden="true"
                  >
                    <path d="M0 0L20 12L0 24V0Z" />
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {isVideoModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Project video"
          onClick={closeVideoModal}
        >
          <button
            type="button"
            onClick={closeVideoModal}
            className="absolute right-5 top-5 z-10 text-white text-3xl leading-none hover:opacity-70 transition-opacity"
            aria-label="Close fullscreen video"
          >
            &times;
          </button>

          <video
            ref={modalVideoRef}
            className="max-h-full max-w-full w-full lg:max-w-150 md:w-auto md:max-w-6xl aspect-video object-contain"
            controls
            autoPlay
            //muted
            playsInline
            onClick={(event) => event.stopPropagation()}
          >
            <source src={projectVideo} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      )}
    </>
  );
};

export default Philosophy;