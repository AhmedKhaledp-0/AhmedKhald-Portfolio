import { SocialMediaLinks } from "../Contact/SocialMediaLinks";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-zinc-50 dark:bg-zinc-900 border-t border-zinc-200/80 dark:border-zinc-700/50">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-zinc-100/20 dark:bg-zinc-800/20"></div>

      <div className="container mx-auto px-4 py-8 relative z-10">
        <div className="flex flex-col items-center space-y-5">
          {/* Logo/Name */}
          <div className="text-center">
            <button
              onClick={scrollToTop}
              className="group flex items-center space-x-2 font-bold text-xl transition-all duration-300 hover:scale-105"
            >
              <span className="text-zinc-900 dark:text-zinc-100">
                Ahmed
              </span>
              <span className="text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors">
                Khaled
              </span>
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
            </button>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2 font-medium">
              Frontend Developer
            </p>
          </div>

          {/* Social Links */}
          <div className="flex flex-col items-center space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-px bg-zinc-300 dark:bg-zinc-600"></div>
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 px-2">
                Let's Connect
              </span>
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <div className="w-8 h-px bg-zinc-300 dark:bg-zinc-600"></div>
            </div>
            <SocialMediaLinks />
          </div>

          {/* Copyright */}
          <div className="text-center pt-4 border-t border-zinc-200/80 dark:border-zinc-700/50 w-full max-w-md">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              &copy; {new Date().getFullYear()} Ahmed Khaled. All rights
              reserved.
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-500 mt-1">
              Made with ❤️ using React & TypeScript
            </p>
          </div>
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="h-1 bg-zinc-300/50 dark:bg-zinc-600/50"></div>
    </footer>
  );
};

export default Footer;
