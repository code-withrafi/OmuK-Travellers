import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import LanguageSwitcher from "./LanguageSwitcher";
import { useTranslation } from "react-i18next";

function Navbar() {
  const [open, setOpen] = useState(false);

  const { t, i18n } = useTranslation();

  const links = [
    {
      name: t("navbar.home"),
      path: "#home",
    },
    {
      name: t("navbar.gallery"),
      path: "#gallery",
    },
    {
      name: t("navbar.journeys"),
      path: "#journeys",
    },
    {
      name: t("navbar.about"),
      path: "#about",
    },
    {
      name: t("navbar.vision"),
      path: "#vision",
    },
    {
      name: t("navbar.packages"),
      path: "#packages",
    },
    {
      name: t("navbar.contact"),
      path: "#contact",
    },
  ];

  const handleLinkClick = () => {
    setOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7 }}
      className="
        fixed
        top-0
        left-0
        w-full
        z-[100]
        bg-[#273338]/90
        backdrop-blur-lg
        border-b
        border-white/10
      "
    >
      {/* ============================= */}
      {/* NAVBAR MAIN CONTAINER */}
      {/* ============================= */}

      <div
        className="
          max-w-7xl
          mx-auto
          px-5
          sm:px-6
          py-3
          flex
          items-center
          justify-between
        "
      >
        {/* ============================= */}
        {/* LOGO */}
        {/* ============================= */}

        <a
          href="#home"
          onClick={handleLinkClick}
          className="
            flex
            items-center
            gap-3
            cursor-pointer
            select-none
          "
        >
          <img
            src="/Logo/logo2.png"
            alt="OmuK Travellers Logo"
            className="
              h-10
              w-10
              object-contain
            "
          />

          <h1
            className="
              text-lg
              sm:text-xl
              font-bold
              text-[#FFFAF3]
              whitespace-nowrap
            "
          >
            OmuK Travellers
          </h1>
        </a>

        {/* ============================= */}
        {/* DESKTOP MENU */}
        {/* ============================= */}

        <div
          className="
            hidden
            md:flex
            items-center
            gap-6
            lg:gap-7
          "
        >
          {links.map((link) => (
            <motion.a
              key={link.path}
              href={link.path}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="
                inline-flex
                items-center
                justify-center
                py-2
                text-[#F5F5F5]
                hover:text-[#9CB080]
                transition-colors
                duration-300
                text-sm
                cursor-pointer
                whitespace-nowrap
              "
            >
              {link.name}
            </motion.a>
          ))}

          {/* Language Switcher */}
          <LanguageSwitcher currentLanguage={i18n.language} />
        </div>

        {/* ============================= */}
        {/* MOBILE MENU BUTTON */}
        {/* ============================= */}

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          className="
            md:hidden
            flex
            items-center
            justify-center
            w-11
            h-11
            rounded-lg
            text-[#FFFAF3]
            hover:bg-white/10
            active:bg-white/20
            transition
            duration-200
            cursor-pointer
            touch-manipulation
            relative
            z-[120]
          "
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* ============================= */}
      {/* MOBILE MENU */}
      {/* ============================= */}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: "auto",
            }}
            exit={{
              opacity: 0,
              height: 0,
            }}
            transition={{
              duration: 0.25,
              ease: "easeInOut",
            }}
            className="
              md:hidden
              relative
              z-[110]
              w-full
              bg-[#2B5748]
              border-t
              border-white/10
              shadow-2xl
              overflow-hidden
            "
          >
            <div
              className="
                px-6
                py-5
                flex
                flex-col
                gap-1
              "
            >
              {/* Mobile Navigation Links */}

              {links.map((link) => (
                <motion.a
                  key={link.path}
                  href={link.path}
                  onClick={handleLinkClick}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="
                    flex
                    items-center
                    w-full
                    min-h-[48px]
                    px-3
                    py-3
                    rounded-lg
                    text-[#FFFAF3]
                    text-base
                    font-medium
                    cursor-pointer
                    touch-manipulation
                    select-none
                    hover:bg-white/10
                    active:bg-white/20
                    hover:text-[#9CB080]
                    transition-colors
                    duration-200
                  "
                >
                  {link.name}
                </motion.a>
              ))}

              {/* Mobile Language Switcher */}

              <div
                className="
                  mt-3
                  pt-4
                  border-t
                  border-white/10
                  flex
                  items-center
                "
              >
                <LanguageSwitcher
                  currentLanguage={i18n.language}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

export default Navbar;