import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { icons } from "../../utils/icons";
import myPhoto from "../../assets/ahmed.webp";
import NowPlayingBadge from "../NowPlayingBadge/NowPlayingBadge";

const Hero = () => {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative min-h-screen flex items-center overflow-hidden bg-zinc-50 dark:bg-zinc-900 pt-14 lg:pt-16"
    >
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-6">
          {/* Left Section */}
          <div className="flex-1 text-center lg:text-left max-w-xl lg:max-w-2xl">
            <h2 className="text-sm md:text-base text-zinc-500 dark:text-zinc-500 mb-1 tracking-wide uppercase">
              Hello, I'm
            </h2>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-2 leading-tight">
              <span className="text-zinc-900 dark:text-zinc-100">
                Ahmed Khaled
              </span>
            </h1>

            <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold text-zinc-600 dark:text-zinc-400 mb-3">
              Frontend{" "}
              <span className="text-zinc-900 dark:text-zinc-100">
                Developer
              </span>
            </h2>

            <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-500 mb-2">
              <FontAwesomeIcon icon={icons.location} className="h-3 w-3" />
              Cairo, Egypt
            </span>

            <div className="flex justify-center lg:justify-start items-center h-8 mb-5">
              <NowPlayingBadge />
            </div>

            <p className="text-sm md:text-base text-zinc-600 dark:text-zinc-400 mb-6 leading-relaxed max-w-lg lg:max-w-xl">
              Frontend developer focused on building responsive web
              applications with modern technologies. I specialize in React.js
              and convert designs into clean, efficient code.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col justify-center sm:flex-row lg:justify-start gap-3">
              <a
                href="https://ahmed-khaled-portfolio-orcin.vercel.app/AhmedKhaledCV.pdf"
                download="Ahmed_Khaled_CV.pdf"
                target="_blank"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-zinc-300 dark:border-zinc-600 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-sm font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
              >
                <FontAwesomeIcon icon={icons.download} className="h-4 w-4" />
                Download CV
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-300 text-sm font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                <span>Let's Connect</span>
                <FontAwesomeIcon icon={icons.arrow} className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex-1 w-full max-w-sm lg:max-w-md relative">
            <div className="relative rounded-2xl border border-zinc-200 dark:border-zinc-700/50 overflow-hidden">
              <img
                src={myPhoto}
                alt="Ahmed Khaled photo"
                width="400"
                height="400"
                fetchPriority="high"
                className="w-full h-auto object-cover"
              />
            </div>

            <div className="absolute top-10 -right-5 w-10 h-10 bg-white dark:bg-zinc-800/80 rounded-full flex items-center justify-center border border-zinc-200 dark:border-zinc-700/50 animate-float">
              <FontAwesomeIcon
                icon={icons.code}
                className="h-4 w-4 text-zinc-600 dark:text-zinc-400"
              />
            </div>
            <div className="absolute bottom-10 -left-5 w-10 h-10 bg-white dark:bg-zinc-800/80 rounded-full flex items-center justify-center border border-zinc-200 dark:border-zinc-700/50 animate-float-delayed">
              <FontAwesomeIcon
                icon={icons.design}
                className="h-4 w-4 text-zinc-600 dark:text-zinc-400"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Hero;
