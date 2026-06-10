import sketchImage from "../assets/process1.png";
import planImage from "../assets/process2.png";
import deliverImage from "../assets/process3.png";

const steps = [
  {
    image: sketchImage,
    title: "Concept & Design",
    description:
      "We begin by understanding your vision, lifestyle, and aspirations to create a design concept tailored to your unique needs.",
  },
  {
    image: planImage,
    title: "Planning & Development",
    description:
      "Detailed planning, material selection, and technical development ensure every aspect of the project is executed with precision.",
  },
  {
    image: deliverImage,
    title: "Execution & Delivery",
    description:
      "Our team oversees every stage of implementation, delivering a refined space that exceeds expectations.",
  },
];

const ProcessSection = () => {
  return (
    <section className="py-20 md:py-28 bg-sand">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <h2 className="section-heading text-center mb-14 md:mb-20">
          The Process
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-10 md:gap-6 items-start">
          {steps.map((step, idx) => (
            <div key={idx} className="contents">
              <div className="flex flex-col items-center text-center max-w-xs mx-auto">
                {/* Image */}
                <div className="mb-6 flex items-center justify-center">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-32 h-32 md:w-40 md:h-40 object-cover rounded-xl shadow-lg"
                  />
                </div>

                {/* Title */}
                <h3 className="text-lg md:text-xl font-medium text-charcoal mb-4">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Arrow Between Steps */}
              {idx < steps.length - 1 && (
                <div
                  className="hidden md:flex items-center justify-center pt-20 text-charcoal/30"
                  aria-hidden="true"
                >
                  <svg
                    width="40"
                    height="12"
                    viewBox="0 0 40 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                  >
                    <path d="M0 6h32M28 2l8 4-8 4" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-14">
          {steps.map((_, idx) => (
            <button
              key={idx}
              type="button"
              className={`pagination-dot ${
                idx === 0 ? "active" : ""
              }`}
              aria-label={`Process step ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;