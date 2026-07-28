const ContactSection = () => {
  return (
    <section id="contact" className="scroll-mt-24 px-6 pb-24 pt-10 sm:px-8 lg:px-12" dir="rtl">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 rounded-4xl border border-white/10 bg-white/3 p-8 sm:p-10 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[0.7rem] uppercase tracking-[0.45em] text-white/60">
            ارتباط با من
          </p>
          <h3 className="mt-3 text-2xl font-semibold text-white">
            برای هماهنگی پروژه و همکاری، در تماس باشید.
          </h3>
        </div>
        <a href="mailto:hello@alifatahi.com" className="text-sm text-white/80 transition hover:text-white">
          hello@alifatahi.com
        </a>
      </div>
    </section>
  );
};

export default ContactSection;
