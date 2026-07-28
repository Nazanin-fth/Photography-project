"use client";

import Image from "next/image";
import Navbar from "../../layout/navbar";

const heroImage = "/images/hero/IMG_0240.JPG";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-black"
      dir="rtl"
    >
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col lg:flex-row">
        <div className="relative min-h-[72vh] w-full lg:min-h-screen lg:w-[66%]">
          <Image
            dir="ltr"
            src={heroImage}
            alt="عکس هنری از عکاسی حرفه ای"
            fill
            sizes="(max-width: 1024px) 100vw, 55vw"
            loading="lazy"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-linear-to-r from-black/75 via-black/30 to-transparent" />
          <Navbar />

          {/* <div className="absolute bottom-8 left-6 right-6 z-20 max-w-md rounded-3xl border border-white/10 bg-black/20 p-5 backdrop-blur-sm sm:bottom-10 sm:left-8 sm:right-8 sm:p-6">
            <p className="text-[0.68rem] uppercase tracking-[0.45em] text-white/70">
              عکاسی و روایت بصری
            </p>
            <h1 className="mt-3 text-2xl font-semibold leading-tight text-white drop-shadow-[0_0_25px_rgba(255,255,255,0.18)] sm:text-3xl">
              روایت های روشن در سکوت تصویر
            </h1>
          </div> */}
        </div>

        <div className="flex w-full items-center justify-center bg-black px-6 py-16 sm:px-8 lg:w-[45%] lg:px-10 lg:py-20">
          <div className="max-w-lg animate-[fadeInRight_0.9s_ease-out_forwards]">
            <p className="text-[0.68rem] uppercase tracking-[0.5em] text-white/60">
              Photographer
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-white drop-shadow-[0_0_18px_rgba(255,255,255,0.12)] sm:text-4xl">
              تجربه ای آرام، دقیق و هنری از دنیای تصویر
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/75">
              طراحی ساده، مدرن و مینیمال برای معرفی هویت بصری شما.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
