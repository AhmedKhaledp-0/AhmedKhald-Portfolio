import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { icons } from "../../utils/icons";
import { projects } from "../../utils/constants";
import { useEffect, useRef, useState } from "react";

const Projects = () => {
  const [modal, setModal] = useState<{
    imgHigh: string;
    title: string;
    description: string;
    role?: string;
  } | null>(null);

  const [tooltip, setTooltip] = useState<{
    skills: string[];
    x: number;
    y: number;
  } | null>(null);

  const openModal = (project: (typeof projects)[0]) => {
    setModal({
      imgHigh: project.imgHigh,
      title: project.title,
      description: project.description,
      role: project.role,
    });
  };

  const closeModal = () => {
    setModal(null);
  };

  useEffect(() => {
    if (modal) {
      document.body.style.overflow = "hidden";

      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          closeModal();
        }
      };

      document.addEventListener("keydown", handleEscape);

      return () => {
        document.body.style.overflow = "unset";
        document.removeEventListener("keydown", handleEscape);
      };
    }
  }, [modal]);

  useEffect(() => {
    if (tooltip) {
      const handleEsc = (e: KeyboardEvent) => {
        if (e.key === "Escape") setTooltip(null);
      };
      const handleClickOutside = () => setTooltip(null);
      window.addEventListener("keydown", handleEsc);
      window.addEventListener("click", handleClickOutside);
      return () => {
        window.removeEventListener("keydown", handleEsc);
        window.removeEventListener("click", handleClickOutside);
      };
    }
  }, [tooltip]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      closeModal();
    }
  };

  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!modal) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const timer = setTimeout(() => {
      modalRef.current?.focus();
    }, 0);

    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const modalEl = modalRef.current;
      if (!modalEl) return;
      const focusable = modalEl.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleTab);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("keydown", handleTab);
      prevFocus?.focus();
    };
  }, [modal]);

  const MAX_VISIBLE_SKILLS = 4;
  return (
    <section
      id="projects"
      aria-label="Projects"
      className="relative py-16 lg:py-24 overflow-hidden bg-zinc-50 dark:bg-zinc-900"
    >
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2">
            <span className="text-zinc-900 dark:text-zinc-100">
              My
            </span>{" "}
            <span className="text-zinc-700 dark:text-zinc-300">Projects</span>
          </h2>

          <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto leading-relaxed">
            Showcasing my latest work in web development and interactive
            experiences
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white dark:bg-zinc-800/60 rounded-2xl overflow-hidden transition-all duration-500 border border-zinc-200 dark:border-zinc-700/50 flex flex-col h-full"
            >
              {/* Image Container */}
              <div className="h-56 bg-zinc-100 dark:bg-zinc-800 flex-shrink-0">
                <img
                  src={project.image}
                  alt={project.title}
                  width="400"
                  height="224"
                  className="w-full h-full object-cover rounded-t-2xl group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                  onClick={() => openModal(project)}
                />
              </div>

              {/* Content */}
              <div className="p-3 flex flex-col justify-between flex-grow">
                <div>
                    <h3 className="text-base md:text-lg font-bold text-zinc-800 dark:text-zinc-200 mb-1.5 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors duration-300">
                      {project.title}
                    </h3>

                    <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-2 leading-relaxed line-clamp-2 group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition-colors duration-300">
                    {project.description}
                  </p>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {project.skills.slice(0, MAX_VISIBLE_SKILLS).map((skill, idx) => (
                      <span
                        key={idx}
                        className="bg-zinc-100 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-400 text-[11px] font-medium px-2.5 py-0.5 rounded-full border border-zinc-200 dark:border-zinc-600"
                      >
                        {skill}
                      </span>
                    ))}
                    {project.skills.length > MAX_VISIBLE_SKILLS && (
                      <span
                        className="relative bg-zinc-100 dark:bg-zinc-700 text-zinc-500 dark:text-zinc-400 text-[11px] font-medium px-2.5 py-0.5 rounded-full border border-zinc-200 dark:border-zinc-600 cursor-pointer hover:bg-zinc-200 dark:hover:bg-zinc-600 transition-colors"
                        onMouseEnter={(e) =>
                          setTooltip({
                            skills: project.skills.slice(MAX_VISIBLE_SKILLS),
                            x: e.clientX,
                            y: e.clientY,
                          })
                        }
                        onMouseMove={(e) =>
                          setTooltip((prev) =>
                            prev
                              ? { ...prev, x: e.clientX, y: e.clientY }
                              : null
                          )
                        }
                        onMouseLeave={() => setTooltip(null)}
                        onClick={(e) => {
                          e.stopPropagation();
                          setTooltip((prev) =>
                            prev
                              ? null
                              : {
                                  skills: project.skills.slice(MAX_VISIBLE_SKILLS),
                                  x: e.clientX,
                                  y: e.clientY,
                                }
                          );
                        }}
                      >
                        +{project.skills.length - MAX_VISIBLE_SKILLS}
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-2 mt-auto pt-2 border-t border-zinc-200 dark:border-zinc-700/50">
                  {project.github === "NA" ? (
                    <span className="flex items-center justify-center gap-1.5 text-zinc-400 dark:text-zinc-500 text-xs py-1.5 px-3 rounded-full border border-zinc-200 dark:border-zinc-700/30">
                      <FontAwesomeIcon
                        icon={icons.github}
                        className="h-3.5 w-3.5"
                      />
                      Private
                    </span>
                  ) : (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 text-xs font-medium py-1.5 px-3 rounded-full border border-zinc-200 dark:border-zinc-600 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                    >
                      <FontAwesomeIcon
                        icon={icons.github}
                        className="h-3.5 w-3.5"
                      />
                      Code
                    </a>
                  )}

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 bg-zinc-800 hover:bg-zinc-700 dark:bg-zinc-200 dark:hover:bg-zinc-300 text-white dark:text-zinc-900 text-xs font-medium py-1.5 px-3 rounded-full transition-colors"
                  >
                    <FontAwesomeIcon
                      icon={icons.externalLink}
                      className="h-3 w-3"
                    />
                    Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Skills Tooltip */}
        {tooltip && (
          <div
            className="fixed z-50 pointer-events-none"
            style={{ left: tooltip.x + 12, top: tooltip.y - 10 }}
          >
            <div className="bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 shadow-sm">
              <div className="flex flex-wrap gap-1.5 max-w-[200px]">
                {tooltip.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="bg-zinc-100 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-400 text-[11px] font-medium px-2 py-0.5 rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Bottom decoration */}
        <div className="text-center mt-8">
          <div className="inline-flex items-center gap-2 text-zinc-400 dark:text-zinc-500">
            <div className="w-6 h-px bg-zinc-300 dark:bg-zinc-600"></div>
            <span className="text-xs font-medium">More projects coming</span>
            <div className="w-6 h-px bg-zinc-300 dark:bg-zinc-600"></div>
          </div>
        </div>
      </div>
      {/* Image Modal */}
      {modal && (
        <div
          ref={modalRef}
          role="dialog"
          aria-modal="true"
          aria-label="Project image preview"
          tabIndex={-1}
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
          onClick={handleBackdropClick}
        >
          <div className="relative max-w-4xl w-full">
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute -top-10 right-0 text-zinc-400 hover:text-white transition-colors"
            >
              <FontAwesomeIcon icon={icons.xmark} className="h-5 w-5" />
            </button>

            {/* Modal Content */}
            <div className="rounded-2xl overflow-hidden">
              {/* Image */}
              <div className="relative min-h-[300px]">
                <img
                  src={modal.imgHigh}
                  alt={modal.title}
                  width="800"
                  height="450"
                  className="w-full h-auto max-h-[60vh] object-cover"
                />
                <div className="absolute inset-0 bg-black/60"></div>

                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-3 mb-0 md:mb-2">
                    <h3 className="text-lg md:text-2xl font-bold text-white">
                      {modal.title}
                    </h3>
                    {modal.role && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-zinc-700/80 text-white border border-zinc-500/30">
                        <FontAwesomeIcon
                          icon={icons.code}
                          className="h-3 w-3 mr-1.5"
                        />
                        {modal.role}
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-white/90 text-sm md:text-base leading-relaxed  max-w-2xl">
                    {modal.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
