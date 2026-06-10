import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import projectVideo1 from "../assets/project1.mp4";
import projectVideo2 from "../assets/project2.mp4";
import projectVideo3 from "../assets/project3.mp4";
import projectVideo4 from "../assets/project4.mp4";

const projects = [
  {
    id: 1,
    title: "Luxurious Houses Designs",
    description:
      "Luxury houses are defined by precision, proportion, and timeless elegance. Every space is carefully curated to balance comfort with sophistication, combining natural materials, refined textures, and expansive layouts. Floor-to-ceiling glazing, seamless indoor-outdoor transitions, and bespoke detailing create homes that feel both private and grand.",
    image:
      "https://i.pinimg.com/736x/6a/08/f1/6a08f1239fb3ff3dd5e7bfc580969bd3.jpg",
    video: projectVideo1,
  },
  {
    id: 2,
    title: "High-End Swimming Pools",
    description:
      "Premium pool designs blend architectural precision with luxury landscaping. Featuring infinity edges, heated systems, integrated lighting, and surrounding relaxation areas, these aquatic spaces become focal points of resort-style living. Every element, from water features to surrounding decking, is crafted for both visual impact and functional elegance.",
    image:
      "https://i.pinimg.com/736x/71/48/f7/7148f7c8be269b05fec5520b0643b886.jpg",
    video: projectVideo2,
  },
  {
    id: 3,
    title: "Futuristic Houses Designs",
    description:
      "Futuristic home designs embrace cutting-edge architecture and smart technology. Clean lines, minimalist aesthetics, and innovative materials create spaces that feel ahead of their time. Integration of sustainable systems, automated lighting, climate control, and open floor plans define these forward-thinking residences.",
    image:
      "https://i.pinimg.com/1200x/66/4f/23/664f2325ae3e7bbb151277cb4e37be8e.jpg",
   video: projectVideo3,
  },
  {
    id: 4,
    title: "Penthouse Living Designs",
    description:
      "Penthouse designs maximize skyline views and urban sophistication. High ceilings, panoramic windows, and curated amenities create exclusive sanctuaries above the city. Every detail, from premium finishes to private terraces, reflects uncompromising luxury and refined taste.",
    image:
      "https://i.pinimg.com/736x/bd/1f/5c/bd1f5c7abb7f08f9ae556a1bcca08a37.jpg",
    video: projectVideo4,
  },
];


const ProjectsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () =>
    setActiveIndex((i) => (i > 0 ? i - 1 : projects.length - 1));
  const next = () =>
    setActiveIndex((i) => (i < projects.length - 1 ? i + 1 : 0));

const [activeProject, setActiveProject] = useState(null);

useEffect(() => {
  if (!activeProject) return;

  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      setActiveProject(null);
    }
  };

  document.body.style.overflow = "hidden";
  window.addEventListener("keydown", handleKeyDown);

  return () => {
    document.body.style.overflow = "";
    window.removeEventListener("keydown", handleKeyDown);
  };
    }, [activeProject]);
    
  return (
    <>
    <section id="works" className="py-20  md:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex items-center justify-between mb-10 md:mb-14">
          <h2 className="section-heading">Selected Projects</h2>
          <div className="flex items-center gap-4">
            <button
              type="button"
              className="carousel-btn"
              aria-label="Previous project"
              onClick={prev}
            >
              <ChevronLeft size={14} />
            </button>
            <button
              type="button"
              className="carousel-btn"
              aria-label="Next project"
              onClick={next}
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        <div className="overflow-hidden">
          <div
            className="flex gap-5 md:gap-10 transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(calc(-${activeIndex} * (min(100%, 340px) + 1.25rem)))`,
            }}
          >
            {projects.map((project) => (
              <article
                key={project.id}
                className="group shrink-0 w-[min(100%,340px)] cursor-pointer"
              >
                <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="group block w-full text-left"
                    aria-label={`Open video for ${project.title}`}
                  >
                    <span className="relative block overflow-hidden rounded-4xl mb-8">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full aspect-3/4 object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <span className="w-16 h-16 rounded-full border border-white/80 flex items-center justify-center backdrop-blur-sm bg-white/10">
                          <svg
                            width="18"
                            height="22"
                            viewBox="0 0 20 24"
                            fill="white"
                            className="ml-1"
                            aria-hidden="true"
                          >
                            <path d="M0 0L20 12L0 24V0Z" />
                          </svg>
                        </span>
                      </span>
                    </span>
                  </button>

                  <p className="text-[16px] tracking-[0.15em] uppercase font-light text-charcoal mb-3">
                    {project.title}
                  </p>
                
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>

    {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-black/95 p-4 md:p-8 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
          onClick={() => setActiveProject(null)}
        >
          <button
            type="button"
            onClick={() => setActiveProject(null)}
            className="fixed right-5 top-5 z-10 text-white text-3xl leading-none hover:opacity-70 transition-opacity"
            aria-label="Close project video"
          >
            &times;
          </button>

          <div
            className="min-h-full flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12 max-w-7xl mx-auto"
            onClick={(event) => event.stopPropagation()}
          >
            <video
              className="w-full lg:w-2/3 max-h-[70vh] object-contain"
              controls
              autoPlay
              playsInline
            >
              <source src={activeProject.video} type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            <div className="w-full lg:w-1/3 text-white">
              <h3 className="font-serif text-4xl md:text-5xl font-medium mb-6">
                {activeProject.title}
              </h3>
              <p className="text-base md:text-lg leading-relaxed font-light text-white/75">
                {activeProject.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProjectsSection;
