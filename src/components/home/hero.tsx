const Hero = () => {
  return (
    <section
      className="relative flex h-screen items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1492691527719-9d1e07e534b4')",
      }}
    >
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 text-center text-white">
        <p className="mb-4 text-sm uppercase tracking-[0.4em]">
          Photographer
        </p>

        <h1 className="text-5xl font-light md:text-7xl">
          Capturing Stories
        </h1>

        <p className="mt-6 text-white/80">
          Concert • Portrait • Nature
        </p>
      </div>
    </section>
  );
};

export default Hero;