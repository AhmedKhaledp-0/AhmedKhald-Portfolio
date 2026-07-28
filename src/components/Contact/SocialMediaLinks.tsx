import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { links } from "../../utils/constants";

export const SocialMediaLinks = () => {
  return (
    <div className="flex gap-2 flex-wrap items-center justify-center">
      {links.map(({ href, icon, platform }, index) => (
        <a
          key={index}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-9 h-9 rounded-lg bg-zinc-100 dark:bg-zinc-700 border border-zinc-200 dark:border-zinc-600/50 text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-600 transition-colors"
          aria-label={platform}
        >
          <FontAwesomeIcon icon={icon} className="h-3.5 w-3.5" />
        </a>
      ))}
    </div>
  );
};
