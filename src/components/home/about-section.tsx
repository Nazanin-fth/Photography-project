"use client";

import { useState } from "react";

const projectCards = [
  {
    title: "پروژه های شهری",
    description: "روایت آرام از فضاهای روزمره با نور و ترکیب بندی دقیق.",
  },
  {
    title: "پرتره های شخصی",
    description: "تمرکز بر حس، سکوت و جزئیات ظریف در چهره ها.",
  },
  {
    title: "سری داستانی",
    description: "ساخت روایت تصویری با ریتم، تنش آرام و احساس عمیق.",
  },
  {
    title: "کارهای ادیت شده",
    description: "استفاده از تکنیک های ظریف برای نمایش عمق و هویت.",
  },
];

const AboutSection = () => {
  const [isProjectsOpen, setIsProjectsOpen] = useState(false);

  return (
    <section id="about" className="scroll-mt-24 px-6 py-24 sm:px-8 lg:px-12" dir="rtl">
      <div className="mx-auto max-w-6xl rounded-4xl border border-white/10 bg-white/3 p-8 shadow-[0_0_80px_rgba(255,255,255,0.03)] sm:p-12">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="animate-[fadeInUp_0.8s_ease-out_forwards]">
            <p className="text-[0.7rem] uppercase tracking-[0.45em] text-white/60">
              درباره ی من
            </p>
            <h3 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
              یک نگاه دقیق، آرام و شخصی به هر فضا
            </h3>
          </div>

          <div className="animate-[fadeInUp_0.8s_ease-out_0.15s_forwards]">
            <p className="text-lg leading-8 text-white/75">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است. این متن برای نمایش حس هنری، آرامش و روایت بصری در این بخش طراحی شده است.
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8">
          <button
            type="button"
            onClick={() => setIsProjectsOpen((value) => !value)}
            className="group flex items-center gap-3 text-left text-xl font-semibold text-white transition duration-300 hover:text-white/80"
          >
            <span className="text-[0.72rem] uppercase tracking-[0.38em] text-white/60">
              پروژه های من
            </span>
            <span
              className={`text-2xl transition-transform duration-500 ${isProjectsOpen ? "rotate-45" : "rotate-0"}`}
            >
              +
            </span>
          </button>

          <div className={`grid transition-all duration-700 ease-out ${isProjectsOpen ? "mt-6 grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
            <div className="overflow-hidden">
              <div className={`transition-all duration-700 ${isProjectsOpen ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"}`}>
                <div className="grid gap-4 md:grid-cols-2">
                  {projectCards.map((card) => (
                    <div key={card.title} className="rounded-[1.2rem] border border-white/10 bg-black/30 p-5">
                      <h4 className="text-lg font-semibold text-white">{card.title}</h4>
                      <p className="mt-2 text-sm leading-7 text-white/70">{card.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
