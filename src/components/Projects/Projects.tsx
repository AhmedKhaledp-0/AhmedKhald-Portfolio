import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { icons } from "../../utils/icons";
import { projects } from "../../utils/constants";
import { useEffect, useState } from "react";
import { faTimes } from "@fortawesome/free-solid-svg-icons";

const Projects = () => {
  const [modal, setModal] = useState<{
    imgHigh: string;
    title: string;
    description: string;
    role?: string;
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

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      closeModal();
    }
  };
  return (
    <section
      id="projects"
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white/60 dark:bg-zinc-800/60  rounded-3xl overflow-hidden transition-all duration-500 border border-zinc-200/80 dark:border-zinc-700/50 flex flex-col h-full"
            >
              {/* Image Container */}
              <div className="h-48 lg:h-56 overflow-hidden bg-zinc-100 dark:bg-zinc-800 flex-shrink-0">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 cursor-pointer"
                  onClick={() => openModal(project)}
                />
              </div>

              {/* Content */}
              <div className="p-5 justify-between flex-grow">
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-zinc-800 dark:text-zinc-200 mb-2 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors duration-300">
                    {project.title}
                  </h3>

                  {/* Role Badge */}
                  {project.role && (
                    <div className="mb-2">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700">
                        <FontAwesomeIcon
                          icon={icons.code}
                          className="h-3 w-3 mr-1.5"
                        />
                        {project.role}
                      </span>
                    </div>
                  )}

                  <p className="text-zinc-600 dark:text-zinc-400 mb-4 leading-relaxed group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition-colors duration-300">
                    {project.description}
                  </p>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="bg-zinc-100 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300 text-xs font-medium px-3 py-1 rounded-full border border-zinc-200 dark:border-zinc-600 hover:bg-zinc-200 dark:hover:bg-zinc-600 transition-colors duration-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 items-center justify-between mt-auto">
                  {project.github === "NA" ? (
                    <span className="text-zinc-500 dark:text-zinc-400 italic flex items-center gap-2 text-sm">
                      <FontAwesomeIcon
                        icon={icons.github}
                        className="h-4 w-4"
                      />
                      Private Repository
                    </span>
                  ) : (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors duration-300 font-medium"
                    >
                      <FontAwesomeIcon
                        icon={icons.github}
                        className="h-4 w-4"
                      />
                      Code
                    </a>
                  )}

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 dark:bg-zinc-200 dark:hover:bg-zinc-300 text-white dark:text-zinc-900 px-3 py-1 rounded-full font-semibold text-sm transition-all duration-300 hover:scale-105"
                  >
                    <FontAwesomeIcon
                      icon={icons.externalLink}
                      className="h-4 w-4"
                    />
                    Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom decoration */}
        <div className="text-center mt-10">
          <div className="inline-flex items-center gap-2 text-zinc-500 dark:text-zinc-400">
            <div className="w-8 h-px bg-zinc-300 dark:bg-zinc-600"></div>
            <span className="text-sm font-medium">
              More projects coming soon
            </span>
            <div className="w-8 h-px bg-zinc-300 dark:bg-zinc-600"></div>
          </div>
        </div>
      </div>
      {/* Image Modal */}
      {modal && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
          onClick={handleBackdropClick}
        >
          <div className="relative max-w-4xl w-full">
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute -top-12 right-0 text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-300 transition-colors duration-200 flex items-center gap-2 text-sm font-medium py-2 px-4 rounded-full bg-zinc-50 dark:bg-zinc-700/50"
            >
              <FontAwesomeIcon icon={faTimes} className="h-6 w-6" />
              Close
            </button>

            {/* Modal Content */}
            <div className="rounded-2xl overflow-hidden">
              {/* Image */}
              <div className="relative min-h-[300px]">
                <img
                  src={modal.imgHigh}
                  alt={modal.title}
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
