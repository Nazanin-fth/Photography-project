import Link from "next/link";

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 z-50 w-full">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Link
          href="/"
          className="text-xl font-semibold tracking-widest text-white"
        >
          ALI FATAHI
        </Link>

        <ul className="flex items-center gap-8 text-sm uppercase tracking-wider text-white">
          <li>
            <a href="#about">About</a>
          </li>

          <li>
            <a href="#gallery">Gallery</a>
          </li>

          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;