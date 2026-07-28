import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faEnvelope,
  faPhone,
  faMapMarkerAlt,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp, faTelegram } from "@fortawesome/free-brands-svg-icons";
import { SocialMediaLinks } from "./SocialMediaLinks";

const Contact = () => {
  const instantMethods = [
    {
      name: "WhatsApp",
      icon: faWhatsapp,
      color: "bg-green-600",
      hoverColor: "hover:bg-green-700",
      action: () =>
        window.open(
          "https://wa.me/201118415230?text=Hello%20Ahmed!%20I'd%20like%20to%20discuss%20a%20project%20with%20you.",
          "_blank"
        ),
      description: "Quick chat on WhatsApp",
      available: true,
    },
    {
      name: "Telegram",
      icon: faTelegram,
      color: "bg-blue-600",
      hoverColor: "hover:bg-blue-700",
      action: () => window.open("https://t.me/ahmedKhaledp_0", "_blank"),
      description: "Message me on Telegram",
      available: true,
    },
    {
      name: "Email",
      icon: faEnvelope,
      color: "bg-purple-600",
      hoverColor: "hover:bg-purple-700",
      action: () =>
        window.open(
          "mailto:ahmedkhaled8415230@gmail.com?subject=Project%20Inquiry&body=Hello%20Ahmed,%0D%0A%0D%0AI'd%20like%20to%20discuss%20a%20project%20with%20you.",
          "_blank"
        ),
      description: "Send me an email",
      available: true,
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-16 lg:py-24 overflow-hidden bg-zinc-50 dark:bg-zinc-900"
    >
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">
            <span className="text-zinc-900 dark:text-zinc-100">
              Get In
            </span>{" "}
            <span className="text-zinc-700 dark:text-zinc-300">Touch</span>
          </h2>

          <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto leading-relaxed">
            Ready to collaborate? Let's discuss your project and bring your
            ideas to life
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-5">
            <div className="bg-white/60 dark:bg-zinc-800/60  rounded-3xl p-5 border border-zinc-200/80 dark:border-zinc-700/50">
              <h3 className="text-xl font-bold text-zinc-800 dark:text-zinc-200 mb-4">
                <div className="w-10 h-10 bg-emerald-600 rounded-2xl flex items-center justify-center">
                  <FontAwesomeIcon
                    icon={faEnvelope}
                    className="h-5 w-5 text-white"
                  />
                </div>
                Contact Information
              </h3>

              <div className="space-y-4">
                <div className="group flex flex-col md:flex-row items-start md:items-center gap-3 p-3 rounded-2xl hover:bg-zinc-50/50 dark:hover:bg-zinc-700/50 transition-all duration-300">
                  <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <FontAwesomeIcon
                      icon={faEnvelope}
                      className="h-5 w-5 text-white"
                    />
                  </div>
                  <div>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">
                      Email
                    </p>
                    <p className="text-zinc-800 dark:text-zinc-200 font-semibold">
                      <a href="mailto:ahmedkhaled.dev8@gmail.com">
                        ahmedkhaled.dev8@gmail.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="group flex flex-col md:flex-row items-start md:items-center gap-3 p-3 rounded-2xl hover:bg-zinc-50/50 dark:hover:bg-zinc-700/50 transition-all duration-300">
                  <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <FontAwesomeIcon
                      icon={faPhone}
                      className="h-5 w-5 text-white"
                    />
                  </div>
                  <div>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">
                      Phone
                    </p>
                    <p className="text-zinc-800 dark:text-zinc-200 font-semibold">
                      +201118415230
                    </p>
                  </div>
                </div>

                <div className="group flex flex-col md:flex-row items-start md:items-center gap-3 p-3 rounded-2xl hover:bg-zinc-50/50 dark:hover:bg-zinc-700/50 transition-all duration-300">
                  <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <FontAwesomeIcon
                      icon={faMapMarkerAlt}
                      className="h-5 w-5 text-white"
                    />
                  </div>
                  <div>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">
                      Location
                    </p>
                    <p className="text-zinc-800 dark:text-zinc-200 font-semibold">
                      Cairo, Egypt
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="bg-white/60 dark:bg-zinc-800/60  rounded-3xl p-5 border border-zinc-200/80 dark:border-zinc-700/50">
              <h4 className="text-lg font-bold text-zinc-800 dark:text-zinc-200 mb-4 text-center">
                Connect on Social Media
              </h4>
              <SocialMediaLinks />
            </div>
          </div>

          <div className="bg-white/60 dark:bg-zinc-800/60  rounded-3xl p-5 border border-zinc-200/80 dark:border-zinc-700/50 grid md:grid-cols-2 lg:grid-cols-2 gap-4">
            {instantMethods.map((method, index) => (
              <div
                key={index}
                onClick={method.action}
                className={`group relative bg-white/70 dark:bg-zinc-800/70 rounded-3xl p-5 border border-zinc-200/80 dark:border-zinc-700/50 cursor-pointer transition-all duration-300 hover:scale-105 hover:-translate-y-1 ${
                  method.hoverColor
                } ${
                  index === instantMethods.length - 1 ? "md:col-span-2" : ""
                }`}
              >
                <div className="text-center">
                  <div
                    className={`w-16 h-16 ${method.color} rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <FontAwesomeIcon
                      icon={method.icon}
                      className="h-7 w-7 text-white"
                    />
                  </div>

                  <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-200 mb-2 group-hover:text-blue-600 transition-colors">
                    {method.name}
                  </h3>

                  <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                    {method.description}
                  </p>

                  {method.available && (
                    <div className="flex items-center justify-center gap-2 mt-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-green-600 dark:text-green-400 text-xs font-medium">
                        Online
                      </span>
                    </div>
                  )}
                </div>

                {/* Hover effect overlay */}
                <div
                  className={`absolute inset-0 ${method.color} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-300`}
                ></div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom decoration */}
        <div className="text-center mt-10">
          <div className="inline-flex items-center gap-2 text-zinc-500 dark:text-zinc-400">
            <div className="w-8 h-px bg-zinc-300 dark:bg-zinc-600"></div>
            <span className="text-sm font-medium">
              Let's build something amazing together
            </span>
            <div className="w-8 h-px bg-zinc-300 dark:bg-zinc-600"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
