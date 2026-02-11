"use client";

import { Mail, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 100; // Offset in pixels to scroll above the element
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
    // Close menu after clicking a navigation item
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="fixed top-2 left-0 right-0 z-[10] flex justify-center px-4 pt-6 pb-3 mb-8">
      <nav className="flex items-center justify-between gap-3 md:gap-6 bg-white border-4 border-black rounded-xl py-3 px-4 md:px-6 w-full md:w-[50vw] max-w-full mx-auto shadow-[6px_6px_0px_0px_rgba(0,0,0,1),0_0_30px_rgba(0,0,0,0.2)] backdrop-blur-md bg-white/40 mt-2">
        <img
          src="/images/design-mode/63407fbdc2d4ac5270385fd4_home-he.png"
          alt="Illustrated character avatar"
          className="w-[40px] h-[40px] md:w-[50px] md:h-[50px] object-cover rounded-full shrink-0"
        />

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6 flex-1 justify-center">
          <button
            onClick={() => scrollToSection("home")}
            className="text-[16px] font-bold leading-[20px] hover:opacity-70 transition-opacity whitespace-nowrap cursor-pointer"
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection("skills")}
            className="text-[16px] font-bold leading-[20px] hover:opacity-70 transition-opacity whitespace-nowrap cursor-pointer"
          >
            Skills
          </button>
          <button
            onClick={() => scrollToSection("about")}
            className="text-[16px] font-bold leading-[20px] hover:opacity-70 transition-opacity whitespace-nowrap cursor-pointer"
          >
            About
          </button>
          <button
            onClick={() => scrollToSection("projects")}
            className="text-[16px] font-bold leading-[20px] hover:opacity-70 transition-opacity whitespace-nowrap cursor-pointer"
          >
            Projects
          </button>
          <button
            onClick={() => scrollToSection("experience")}
            className="text-[16px] font-bold leading-[20px] hover:opacity-70 transition-opacity whitespace-nowrap cursor-pointer"
          >
            Experience
          </button>
        </div>

        {/* Mail Button - Hidden on Mobile */}
        <a
          href="mailto:shobhitsingh25032003@gmail.com"
          className="shrink-0 hidden md:block"
        >
          <Button className="bg-black text-white hover:bg-black/90 rounded-sm px-5 h-12 min-w-[48px] cursor-pointer">
            <Mail className="w-10 h-10" strokeWidth={2.5} />
          </Button>
        </a>

        {/* Mobile Hamburger Button - Rightmost */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2 hover:opacity-70 transition-opacity cursor-pointer ml-auto"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <X className="w-6 h-6" strokeWidth={2.5} />
          ) : (
            <Menu className="w-6 h-6" strokeWidth={2.5} />
          )}
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden fixed top-[100px] left-4 right-4 bg-white border-4 border-black rounded-xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] backdrop-blur-md bg-white/95 z-[9]">
          <div className="flex flex-col p-4 space-y-3">
            <button
              onClick={() => scrollToSection("home")}
              className="text-[16px] font-bold leading-[20px] hover:opacity-70 transition-opacity text-left py-2 cursor-pointer"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("skills")}
              className="text-[16px] font-bold leading-[20px] hover:opacity-70 transition-opacity text-left py-2 cursor-pointer"
            >
              Skills
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-[16px] font-bold leading-[20px] hover:opacity-70 transition-opacity text-left py-2 cursor-pointer"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("projects")}
              className="text-[16px] font-bold leading-[20px] hover:opacity-70 transition-opacity text-left py-2 cursor-pointer"
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection("experience")}
              className="text-[16px] font-bold leading-[20px] hover:opacity-70 transition-opacity text-left py-2 cursor-pointer"
            >
              Experience
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
