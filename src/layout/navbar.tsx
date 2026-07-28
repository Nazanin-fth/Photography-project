import Link from "next/link";

const links = [
  { href: "#about", label: "درباره ی من" },
  { href: "#gallery", label: "گالری عکس ها" },
  { href: "#contact", label: "ارتباط با من" },
];

const Navbar = () => {
  return (
    <header className="absolute inset-x-0 top-0 z-30 px-6 py-6 sm:px-8 lg:px-10">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <Link
          href="#home"
          className="text-sm font-semibold uppercase tracking-[0.35em] text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.28)]"
        >
          Ali Fatahi
        </Link>

        <ul className="flex flex-wrap items-center justify-end gap-3 text-[0.8rem] text-white/90 sm:gap-6 sm:text-sm">
          {links.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="transition duration-300 hover:text-white">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;