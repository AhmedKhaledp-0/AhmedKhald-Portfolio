import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { icons } from "../../utils/icons";
import ThemeToggle from "../ThemeToggle/ThemeToggle";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = ["home", "skills", "life-graph", "projects", "github", "contact"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;

          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + height
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  const navItems = [
    { href: "#home", label: "Home" },
    { href: "#skills", label: "Skills" },
    { href: "#life-graph", label: "Timeline" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-colors ${
        isScrolled
          ? "bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-4 lg:px-6">
        <div className="flex justify-between items-center h-14 lg:h-16">
          <a
            href="#home"
            className="flex items-center space-x-1.5 font-bold text-lg lg:text-xl"
            onClick={closeMenu}
          >
            <span className="text-zinc-900 dark:text-zinc-100">Ahmed</span>
            <span className="text-zinc-700 dark:text-zinc-300">Khaled</span>
          </a>

          <div className="hidden md:flex items-center space-x-0.5">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={activeSection === item.href.slice(1) ? "page" : undefined}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  activeSection === item.href.slice(1)
                    ? "text-zinc-900 dark:text-zinc-100 bg-zinc-100 dark:bg-zinc-800"
                    : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200"
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center space-x-2">
            <ThemeToggle />

            <button
              className="md:hidden p-1.5 w-8 h-8 flex justify-center items-center rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              <FontAwesomeIcon
                icon={isMenuOpen ? icons.xmark : icons.bars}
                className="h-4 w-4 text-zinc-700 dark:text-zinc-300"
              />
            </button>
          </div>
        </div>

          <div
            id="mobile-menu"
            className={`md:hidden transition-all duration-300 overflow-hidden ${
              isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
            }`}
          >
          <div className="py-3 space-y-1.5 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md rounded-2xl mt-3 border border-zinc-200 dark:border-zinc-700/20">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className={`block px-5 py-2 rounded mx-3 text-sm font-medium transition-colors ${
                  activeSection === item.href.slice(1)
                    ? "text-zinc-900 dark:text-zinc-100 bg-zinc-100 dark:bg-zinc-800"
                    : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200"
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
