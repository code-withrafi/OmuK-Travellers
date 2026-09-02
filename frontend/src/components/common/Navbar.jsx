"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence, animate } from "framer-motion";
import LanguageSwitcher from "./LanguageSwitcher";
import { useTranslation } from "react-i18next";

function Navbar() {
  const [open, setOpen] = useState(false);

  const { t, i18n } = useTranslation();

  const navRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverX, setHoverX] = useState(null);

  const spotlightX = useRef(0);
  const ambienceX = useRef(0);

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
      name: t("navbar.booking"),
      path: "#booking",
    },
    {
      name: t("navbar.contact"),
      path: "#contact",
    },
  ];

  /*
  ============================================================
  ACTIVE SECTION DETECTION
  ============================================================
  */

  useEffect(() => {
    const handleScroll = () => {
      const sections = links
        .map((link) => document.querySelector(link.path))
        .filter(Boolean);

      let currentIndex = 0;

      sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();

        if (rect.top <= 150) {
          currentIndex = index;
        }
      });

      setActiveIndex(currentIndex);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [i18n.language]);

  /*
  ============================================================
  MOUSE SPOTLIGHT
  ============================================================
  */

  useEffect(() => {
    if (!navRef.current) return;

    const nav = navRef.current;

    const handleMouseMove = (e) => {
      const rect = nav.getBoundingClientRect();

      const x = e.clientX - rect.left;

      setHoverX(x);

      spotlightX.current = x;

      nav.style.setProperty(
        "--spotlight-x",
        `${x}px`
      );
    };

    const handleMouseLeave = () => {
      setHoverX(null);

      const activeItem = nav.querySelector(
        `[data-index="${activeIndex}"]`
      );

      if (!activeItem) return;

      const navRect = nav.getBoundingClientRect();

      const itemRect =
        activeItem.getBoundingClientRect();

      const targetX =
        itemRect.left -
        navRect.left +
        itemRect.width / 2;

      animate(
        spotlightX.current,
        targetX,
        {
          type: "spring",
          stiffness: 200,
          damping: 20,

          onUpdate: (value) => {
            spotlightX.current = value;

            nav.style.setProperty(
              "--spotlight-x",
              `${value}px`
            );
          },
        }
      );
    };

    nav.addEventListener(
      "mousemove",
      handleMouseMove
    );

    nav.addEventListener(
      "mouseleave",
      handleMouseLeave
    );

    return () => {
      nav.removeEventListener(
        "mousemove",
        handleMouseMove
      );

      nav.removeEventListener(
        "mouseleave",
        handleMouseLeave
      );
    };
  }, [activeIndex]);

  /*
  ============================================================
  ACTIVE ITEM AMBIENCE
  ============================================================
  */

  useEffect(() => {
    if (!navRef.current) return;

    const nav = navRef.current;

    const activeItem = nav.querySelector(
      `[data-index="${activeIndex}"]`
    );

    if (!activeItem) return;

    const navRect = nav.getBoundingClientRect();

    const itemRect =
      activeItem.getBoundingClientRect();

    const targetX =
      itemRect.left -
      navRect.left +
      itemRect.width / 2;

    animate(
      ambienceX.current,
      targetX,
      {
        type: "spring",
        stiffness: 200,
        damping: 20,

        onUpdate: (value) => {
          ambienceX.current = value;

          nav.style.setProperty(
            "--ambience-x",
            `${value}px`
          );
        },
      }
    );
  }, [activeIndex, i18n.language]);

  /*
  ============================================================
  LINK CLICK
  ============================================================
  */

  const handleLinkClick = (index) => {
    setActiveIndex(index);
    setOpen(false);
  };

  /*
  ============================================================
  RENDER
  ============================================================
  */

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.7,
          ease: "easeOut",
        }}
        className="
          fixed
          top-0
          left-0
          w-full
          z-[100]
          pointer-events-none
        "
      >

        {/* ================================================= */}
        {/* DESKTOP SPOTLIGHT NAVBAR */}
        {/* ================================================= */}

        <div
          className="
            hidden
            md:flex
            justify-center
            pt-6
            px-4
          "
        >
          <nav
            ref={navRef}
            className="
              spotlight-nav
              relative
              h-14
              rounded-full
              overflow-hidden
              pointer-events-auto
              border
              border-white/10
              shadow-2xl
              backdrop-blur-xl
            "
            style={{
              background:
                "rgba(39, 51, 56, 0.88)",
              minWidth: "fit-content",
            }}
          >

            {/* ================================================= */}
            {/* NAV CONTENT */}
            {/* ================================================= */}

            <ul
              className="
                relative
                z-[10]
                flex
                items-center
                h-full
                px-2
                gap-0
              "
            >

              {/* LOGO */}

              <li
                className="
                  relative
                  h-full
                  flex
                  items-center
                  justify-center
                  mr-1
                "
              >
                <a
                  href="#home"
                  onClick={() =>
                    handleLinkClick(0)
                  }
                  className="
                    flex
                    items-center
                    gap-2
                    px-3
                    py-2
                    rounded-full
                    select-none
                  "
                >
                  <img
                    src="/Logo/logo2.png"
                    alt="OmuK Travellers Logo"
                    className="
                      h-8
                      w-8
                      object-contain
                    "
                  />

                  <span
                    className="
                      text-sm
                      font-bold
                      text-[#FFFAF3]
                      whitespace-nowrap
                    "
                  >
                    OmuK Travellers
                  </span>
                </a>
              </li>

              {/* NAVIGATION LINKS */}

              {links.map((link, idx) => (
                <li
                  key={link.path}
                  className="
                    relative
                    h-full
                    flex
                    items-center
                    justify-center
                  "
                >
                  <a
                    href={link.path}
                    data-index={idx}
                    onClick={(e) => {
                      e.preventDefault();

                      handleLinkClick(idx);

                      document
                        .querySelector(link.path)
                        ?.scrollIntoView({
                          behavior: "smooth",
                        });
                    }}
                    className={`
                      relative
                      px-3
                      lg:px-4
                      py-2
                      text-sm
                      font-medium
                      transition-colors
                      duration-200
                      rounded-full
                      whitespace-nowrap
                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-[#9CB080]/50
                      ${
                        activeIndex === idx
                          ? "text-[#FFFAF3]"
                          : "text-[#F5F5F5]/70 hover:text-[#FFFAF3]"
                      }
                    `}
                  >
                    {link.name}
                  </a>
                </li>
              ))}

              {/* LANGUAGE SWITCHER */}

              <li
                className="
                  relative
                  h-full
                  flex
                  items-center
                  justify-center
                  ml-1
                  pl-2
                  border-l
                  border-white/10
                "
              >
                <LanguageSwitcher
                  currentLanguage={
                    i18n.language
                  }
                />
              </li>

            </ul>

            {/* ================================================= */}
            {/* 1. MOUSE SPOTLIGHT */}
            {/* ================================================= */}

            <div
              className="
                pointer-events-none
                absolute
                bottom-0
                left-0
                w-full
                h-full
                z-[1]
                transition-opacity
                duration-300
              "
              style={{
                opacity:
                  hoverX !== null ? 1 : 0,

                background: `
                  radial-gradient(
                    120px circle
                    at var(--spotlight-x) 100%,
                    rgba(156, 176, 128, 0.18) 0%,
                    transparent 55%
                  )
                `,
              }}
            />

            {/* ================================================= */}
            {/* 2. ACTIVE ITEM AMBIENCE */}
            {/* ================================================= */}

            <div
              className="
                pointer-events-none
                absolute
                bottom-0
                left-0
                w-full
                h-[2px]
                z-[2]
              "
              style={{
                background: `
                  radial-gradient(
                    65px circle
                    at var(--ambience-x) 0%,
                    rgba(156, 176, 128, 1) 0%,
                    transparent 100%
                  )
                `,
              }}
            />

          </nav>
        </div>

        {/* ================================================= */}
        {/* MOBILE NAVBAR */}
        {/* ================================================= */}

        <div
          className="
            md:hidden
            pointer-events-auto
            bg-[#273338]/90
            backdrop-blur-xl
            border-b
            border-white/10
          "
        >
          <div
            className="
              px-5
              py-3
              flex
              items-center
              justify-between
            "
          >

            {/* LOGO */}

            <a
              href="#home"
              onClick={() =>
                handleLinkClick(0)
              }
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
                  font-bold
                  text-[#FFFAF3]
                  whitespace-nowrap
                "
              >
                OmuK Travellers
              </h1>
            </a>

            {/* MENU BUTTON */}

            <button
              type="button"
              onClick={() =>
                setOpen((prev) => !prev)
              }
              aria-label={
                open
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={open}
              className="
                flex
                items-center
                justify-center
                w-11
                h-11
                rounded-full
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
              {open ? (
                <X size={28} />
              ) : (
                <Menu size={28} />
              )}
            </button>

          </div>

          {/* ================================================= */}
          {/* MOBILE MENU */}
          {/* ================================================= */}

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

                  {/* MOBILE LINKS */}

                  {links.map((link, idx) => (
                    <motion.a
                      key={link.path}
                      href={link.path}
                      onClick={() => {
                        handleLinkClick(idx);

                        setTimeout(() => {
                          document
                            .querySelector(link.path)
                            ?.scrollIntoView({
                              behavior: "smooth",
                            });
                        }, 50);
                      }}
                      whileTap={{
                        scale: 0.98,
                      }}
                      transition={{
                        duration: 0.15,
                      }}
                      className={`
                        flex
                        items-center
                        w-full
                        min-h-[48px]
                        px-4
                        py-3
                        rounded-full
                        text-base
                        font-medium
                        cursor-pointer
                        touch-manipulation
                        select-none
                        transition-all
                        duration-200
                        ${
                          activeIndex === idx
                            ? "bg-white/10 text-[#FFFAF3]"
                            : "text-[#FFFAF3] hover:bg-white/10 hover:text-[#9CB080]"
                        }
                      `}
                    >
                      {link.name}
                    </motion.a>
                  ))}

                  {/* MOBILE LANGUAGE SWITCHER */}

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
                      currentLanguage={
                        i18n.language
                      }
                    />
                  </div>

                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </motion.nav>

      {/* ================================================= */}
      {/* SPOTLIGHT STYLES */}
      {/* ================================================= */}

      <style jsx>{`
        .spotlight-nav {
          --spotlight-x: 0px;
          --ambience-x: 0px;
        }

        .spotlight-nav::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          background:
            linear-gradient(
              135deg,
              rgba(255, 255, 255, 0.08),
              transparent 40%
            );
          z-index: 0;
        }

        .spotlight-nav::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          box-shadow:
            inset 0 1px 0
              rgba(255, 255, 255, 0.08),
            inset 0 -1px 0
              rgba(0, 0, 0, 0.2);
          z-index: 3;
        }
      `}</style>
    </>
  );
}

export default Navbar;