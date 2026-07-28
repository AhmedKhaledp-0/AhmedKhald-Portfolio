import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faPhone,
  faMapMarkerAlt,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp, faTelegram } from "@fortawesome/free-brands-svg-icons";
import { SocialMediaLinks } from "./SocialMediaLinks";

const Contact = () => {
  const contactInfo = [
    {
      icon: faEnvelope,
      label: "Email",
      value: "ahmedkhaled.dev8@gmail.com",
      href: "mailto:ahmedkhaled.dev8@gmail.com",
    },
    {
      icon: faPhone,
      label: "Phone",
      value: "+201118415230",
    },
    {
      icon: faMapMarkerAlt,
      label: "Location",
      value: "Cairo, Egypt",
    },
  ];

  const instantMethods = [
    {
      name: "WhatsApp",
      icon: faWhatsapp,
      action: () =>
        window.open(
          "https://wa.me/201118415230?text=Hello%20Ahmed!%20I'd%20like%20to%20discuss%20a%20project%20with%20you.",
          "_blank"
        ),
    },
    {
      name: "Telegram",
      icon: faTelegram,
      action: () => window.open("https://t.me/ahmedKhaledp_0", "_blank"),
    },
    {
      name: "Email",
      icon: faEnvelope,
      action: () =>
        window.open(
          "mailto:ahmedkhaled8415230@gmail.com?subject=Project%20Inquiry&body=Hello%20Ahmed,%0D%0A%0D%0AI'd%20like%20to%20discuss%20a%20project%20with%20you.",
          "_blank"
        ),
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-16 lg:py-24 bg-zinc-50 dark:bg-zinc-900"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2">
              <span className="text-zinc-900 dark:text-zinc-100">
                Get In
              </span>{" "}
              <span className="text-zinc-700 dark:text-zinc-300">Touch</span>
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Ready to collaborate? Let's discuss your project
            </p>
          </div>

          {/* Contact card */}
          <div className="bg-white dark:bg-zinc-800/60 rounded-2xl border border-zinc-200 dark:border-zinc-700/50 p-3">
            <div className="grid md:grid-cols-3 gap-3 mb-4">
              {contactInfo.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-zinc-100 dark:bg-zinc-700 flex items-center justify-center shrink-0 mt-0.5">
                    <FontAwesomeIcon
                      icon={item.icon}
                      className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400"
                    />
                  </div>
                  <div>
                    <p className="text-xs text-zinc-400 dark:text-zinc-500 mb-0.5">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-sm text-zinc-700 dark:text-zinc-300 font-medium hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm text-zinc-700 dark:text-zinc-300 font-medium">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-zinc-200 dark:border-zinc-700/50 pt-3 space-y-4">
              <div className="text-center">
                <p className="text-xs text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-3">
                  Connect
                </p>
                <SocialMediaLinks />
              </div>

              <div className="text-center">
                <p className="text-xs text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-3">
                  Quick Message
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {instantMethods.map((method, i) => (
                    <button
                      key={i}
                      onClick={method.action}
                      className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-700/50 bg-zinc-100 dark:bg-zinc-800/40 text-zinc-700 dark:text-zinc-300 text-sm font-medium hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                    >
                      <FontAwesomeIcon
                        icon={method.icon}
                        className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400"
                      />
                      {method.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
