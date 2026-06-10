import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import journal1 from "../assets/journal1.jpg";
import journal2 from "../assets/journal2.jpg";
import journal3 from "../assets/journal3.jpg";
import journal4 from "../assets/journal4.jpg";
import journal5 from "../assets/journal5.jpg";

const articles = [
  {
    id: 1,
    title: "The Trends in Interior Design's Finest Nuances",
    excerpt:
      "Contemporary interior design is increasingly focused on subtle details that elevate everyday experiences. Rather than relying on dramatic statements, today's luxury interiors emphasize craftsmanship, texture, and thoughtful composition.\n\n Curved forms, integrated lighting, natural finishes, and bespoke furnishings are shaping spaces that feel both modern and enduring. Designers are embracing quiet sophistication, allowing carefully considered details to create lasting impressions. These nuanced elements bring warmth, authenticity, and individuality to modern homes while maintaining a sense of effortless elegance.",
    image: journal4,
  },
  {
    id: 2,
    title: "Luxury Swimming Pools as Architectural Statements",
    excerpt:
      "Modern swimming pools have evolved far beyond recreation, becoming integral elements of architectural design. Contemporary pool concepts are crafted to complement the surrounding environment while enhancing the overall living experience.\n\n Infinity edges, reflective surfaces, underwater lighting, and seamless indoor-outdoor transitions transform pools into visual focal points. Whether overlooking a city skyline, coastal landscape, or private garden, luxury pools create a sense of tranquility and exclusivity. By blending water, light, and architecture, these spaces become personal sanctuaries designed for relaxation, entertainment, and timeless beauty.",
    image: journal2,
  },
  {
    id: 3,
    title: "Designing with Light, Texture, and Calm",
    excerpt:
      "Exceptional interiors are shaped not only by furniture and architecture but by the way light interacts with space. Natural daylight, layered illumination, and tactile materials work together to create environments that promote comfort and well-being. \n\nSoft textiles, textured walls, handcrafted finishes, and subtle contrasts add depth without overwhelming the senses. By carefully considering how light moves throughout the day, designers can transform ordinary rooms into serene retreats that feel dynamic, peaceful, and effortlessly elegant.",
    image: journal3,
  },
  {
    id: 4,
    title: "The Art of Curated Material Palettes",
    excerpt:
      "Every memorable interior begins with a thoughtful selection of materials. A curated material palette establishes visual harmony by combining complementary textures, colors, and finishes that enhance the architectural character of a space.\n\n Natural stone, brushed metals, warm woods, and sophisticated fabrics can be layered to create richness and depth while maintaining cohesion. The key lies in restraint—choosing materials that work together rather than compete for attention. When carefully balanced, a curated palette becomes the silent language that defines a home's personality and timeless appeal.",
    image: journal1,
  },
  {
    id: 5,
    title: "Warm Minimalism for Modern Living Spaces",
    excerpt:
      "Modern living spaces are increasingly embracing warm minimalism—a design philosophy that balances simplicity with comfort. Unlike traditional minimalism, which often prioritizes stark surfaces and restrained palettes, warm minimalism introduces natural materials, soft textures, and inviting tones to create environments that feel both refined and welcoming.\n\nWood finishes, linen fabrics, stone accents, and muted earth colors form the foundation of this approach. Furniture is carefully selected for both function and beauty, allowing each piece to contribute meaningfully to the overall atmosphere. The result is a home that feels uncluttered yet deeply personal, offering a sense of calm and balance in everyday life.",
    image: journal5,
  },
];

const JournalSection = () => {
  const [page, setPage] = useState(0);
  const [selectedArticle, setSelectedArticle] = useState(null);

  const totalPages = Math.ceil(articles.length / 3);

  const prev = () =>
    setPage((p) => (p > 0 ? p - 1 : totalPages - 1));

  const next = () =>
    setPage((p) => (p < totalPages - 1 ? p + 1 : 0));

  const visibleArticles = articles.slice(page * 3, page * 3 + 3);

  useEffect(() => {
    if (!selectedArticle) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedArticle(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedArticle]);

  return (
    <>
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex items-center justify-between mb-10 md:mb-14">
            <h2 className="section-heading">Journal</h2>

            <div className="flex items-center gap-4">
              <button
                type="button"
                className="carousel-btn"
                aria-label="Previous articles"
                onClick={prev}
              >
                <ChevronLeft size={14} />
              </button>

              <button
                type="button"
                className="carousel-btn"
                aria-label="Next articles"
                onClick={next}
              >
                <ChevronRight size={14} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {visibleArticles.map((article) => (
              <article
                key={article.id}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden aspect-2/3 mb-5">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover object-center rounded-3xl transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>

                <h3 className="font-serif text-base text-charcoal leading-snug mb-3 group-hover:text-muted transition-colors duration-300">
                  {article.title}
                </h3>

                <p className="text-xs text-muted leading-[1.85] mb-4 line-clamp-2">
                  {article.excerpt}
                </p>

                <button
                  type="button"
                  onClick={() => setSelectedArticle(article)}
                  className="nav-link text-[11px] tracking-[0.15em] uppercase text-charcoal hover:text-muted transition-colors duration-300"
                >
                  Read More
                </button>
              </article>
            ))}
          </div>

          <div className="flex justify-center gap-2 mt-12">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={`pagination-dot ${
                  idx === page ? "active" : ""
                }`}
                aria-label={`Journal page ${idx + 1}`}
                onClick={() => setPage(idx)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="relative bg-cream max-w-5xl w-full max-h-[90vh] overflow-y-auto rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedArticle(null)}
              className="absolute top-5 right-6 text-white bg-black/40 w-12 h-12 rounded-full text-3xl flex items-center justify-center hover:bg-black/60 transition-colors"
            >
              ×
            </button>

            <img
              src={selectedArticle.image}
              alt={selectedArticle.title}
              className="w-full h-75 md:h-125 object-cover rounded-t-3xl"
            />

            <div className="p-8 md:p-12">
              <h2 className="font-serif text-3xl md:text-5xl text-charcoal mb-8">
                {selectedArticle.title}
              </h2>

              <p className="text-muted text-base md:text-lg leading-relaxed whitespace-pre-line">
                {selectedArticle.excerpt}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default JournalSection;