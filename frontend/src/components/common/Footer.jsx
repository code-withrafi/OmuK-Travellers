import { motion } from "framer-motion";

import {
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaLinkedin
} from "react-icons/fa";

import { useTranslation } from "react-i18next";

import footerLinks from "../../data/footer";


const socialIcons = {
  Facebook: FaFacebook,
  Instagram: FaInstagram,
  YouTube: FaYoutube,
  LinkedIn: FaLinkedin
};


function Footer() {

  const { t } = useTranslation();


  return (

    <footer className="bg-[#2B5748]">

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="
          max-w-7xl
          mx-auto
          px-6
          py-16
        "
      >

        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-4
            gap-10
          "
        >

          {/* Brand */}

          <div>

            <h2
              className="
                font-heading
                text-2xl
                font-bold
                text-[#FFFAF3]
              "
            >
              {t("brand.name")}
            </h2>

            <p
              className="
                font-elegant
                mt-4
                text-[#9CB080]
                text-lg
                font-medium
              "
            >
              Travel • Explore • Experience
            </p>

            <p
              className="
                font-elegant
                mt-5
                text-[#F5F5F5]
                leading-relaxed
                text-lg
              "
            >
              {t("brand.motto")}
            </p>

          </div>


          {/* Explore */}

          <div>

            <h3
              className="
                font-heading
                text-xl
                font-semibold
                text-[#FFFAF3]
              "
            >
              {t("footer.explore")}
            </h3>

            <ul className="mt-5 space-y-3">

              {footerLinks.explore.map((item) => (

                <li key={item.name}>

                  <a
                    href={item.link}
                    className="
                      font-body
                      text-[#F5F5F5]
                      hover:text-[#9CB080]
                      transition
                    "
                  >
                    {t(`footer.${item.name.toLowerCase()}`)}
                  </a>

                </li>

              ))}

            </ul>

          </div>


          {/* Community */}

          <div>

            <h3
              className="
                font-heading
                text-xl
                font-semibold
                text-[#FFFAF3]
              "
            >
              {t("footer.community")}
            </h3>

            <p
              className="
                font-body
                mt-5
                text-[#F5F5F5]
                leading-relaxed
              "
            >
              {t("footer.communityDescription")}
            </p>

          </div>


          {/* Social */}

          <div>

            <h3
              className="
                font-heading
                text-xl
                font-semibold
                text-[#FFFAF3]
              "
            >
              {t("footer.followUs")}
            </h3>

            <div className="flex gap-5 mt-6">

              {footerLinks.social.map((item) => {

                const Icon = socialIcons[item.name];

                return (

                  <a
                    key={item.name}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >

                    <Icon
                      size={28}
                      className="
                        text-[#9CB080]
                        hover:text-[#FFFAF3]
                        transition
                      "
                    />

                  </a>

                );

              })}

            </div>

          </div>

        </div>


        {/* Bottom */}

        <div
          className="
            font-body
            mt-14
            pt-8
            border-t
            border-white/10
            text-center
            text-[#F5F5F5]
            text-sm
          "
        >
          © {new Date().getFullYear()} {t("brand.name")}.{" "}
          {t("footer.rights")}
        </div>

      </motion.div>

    </footer>

  );

}


export default Footer;
