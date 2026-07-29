const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer aria-label="Footer" className="relative bg-zinc-50 dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-700/50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center space-y-4">
          <button
            onClick={scrollToTop}
            className="group flex items-center space-x-2 font-bold text-xl transition-colors hover:opacity-70"
          >
            <span className="text-zinc-900 dark:text-zinc-100">Ahmed</span>
            <span className="text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors">
              Khaled
            </span>
          </button>

          <div className="w-full max-w-md pt-4 border-t border-zinc-200 dark:border-zinc-700/50 text-center">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              &copy; {new Date().getFullYear()} Ahmed Khaled. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
