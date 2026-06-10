import HeroImage from "../assets/hero.jpg";
//import HeroImage from "../assets/hero1.jpg";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative w-full h-screen min-h-140 overflow-hidden"
    >
      <img
        src={HeroImage}
        alt="Minimalist luxury living room with neutral tones"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-linear-to-b from-black/25 via-black/10 to-black/40" />

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-[0.08em] uppercase text-white mb-5">
          Aura Elevate
        </h1>
        <p className="text-[16px] sm:text-xs tracking-[0.35em] uppercase text-white">
          Luxury Interior Styling Studio
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
