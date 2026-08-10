import { useState } from "react";
import {
  Menu,
  X,
  ArrowUpRight,  
} from "lucide-react";
import Logo from '../assets/Logo.png'


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);


  const navLinks = [
    {
      name: "Home",
      href: "#home",
    },
    {
      name: "About",
      href: "#about",
    },
    {
      name: "Services",
      href: "#services",
    },
    {
      name: "Why Us",
      href: "#why-us",
    },
    {
      name: "Clients",
      href: "#clients",
    },
    {
      name: "Gallery",
      href: "#gallery",
    },
  ];

  return (
    <header className="fixed left-0 top-0 z-50 w-full">
      <div className="mx-auto max-w-[1400px] px-4 pt-4 sm:px-6 lg:px-8">
        <nav className="relative flex h-[72px] items-center justify-between rounded-2xl border border-black/5 bg-white/90 px-5 shadow-[0_10px_40px_rgba(0,0,0,0.06)] backdrop-blur-xl lg:px-7">

          {/* Logo */}
          <a
            href="#home"
            className="group flex items-center gap-3"
          >
           <img src={Logo} alt="" className="w-full h-12" />
          </a>



          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="group relative text-[13px] font-medium text-[#555] transition-colors duration-300 hover:text-[#171717]"
              >
                {link.name}

                <span className="absolute -bottom-1 left-0 h-[1.5px] w-0 bg-[#F97316] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <a
              href="#contact"
              className="group flex items-center gap-2 rounded-xl bg-[#F97316] px-5 py-3 text-[13px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#EA580C] hover:shadow-[0_10px_25px_rgba(249,115,22,0.25)]"
            >
              Get a Quote

              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 text-[#171717] lg:hidden"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X size={21} />
            ) : (
              <Menu size={21} />
            )}
          </button>

          {/* Mobile Menu */}
          {isOpen && (
            <div className="absolute left-0 right-0 top-[82px] overflow-hidden rounded-2xl border border-black/5 bg-white p-4 shadow-[0_20px_50px_rgba(0,0,0,0.1)] lg:hidden">

              <div className="flex flex-col">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="border-b border-black/5 px-3 py-4 text-sm font-medium text-[#444] transition-colors hover:text-[#F97316]"
                  >
                    {link.name}
                  </a>
                ))}

                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#F97316] px-5 py-3.5 text-sm font-semibold text-white"
                >
                  Get a Quote
                  <ArrowUpRight size={16} />
                </a>
              </div>

            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;