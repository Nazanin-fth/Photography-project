const GallerySection = () => {
  return (
    <section id="gallery" className="scroll-mt-24 px-6 py-20 sm:px-8 lg:px-12" dir="rtl">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="text-[0.7rem] uppercase tracking-[0.4em] text-white/60">
              گالری عکس ها
            </p>
            <h3 className="mt-2 text-2xl font-semibold text-white">نمایش انتخابی از آثار</h3>
          </div>
          <p className="max-w-xl text-sm leading-7 text-white/65">
            در این بخش می توان آثار آینده را با چیدمان مدرن و آرام به نمایش گذاشت.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="h-56 rounded-[1.3rem] border border-white/10 bg-white/4" />
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
