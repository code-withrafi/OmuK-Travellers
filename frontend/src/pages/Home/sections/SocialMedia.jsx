import { motion } from "framer-motion";
import { FaFacebook, FaInstagram, FaYoutube, FaLinkedin } from "react-icons/fa";
import { useTranslation } from "react-i18next";

import SectionTitle from "../../../components/ui/SectionTitle";
import socialLinks from "../../../data/social";


const icons = {
  facebook: FaFacebook,
  instagram: FaInstagram,
  youtube: FaYoutube,
  linkedin: FaLinkedin,
};


function SocialMedia() {

const { t } = useTranslation();


return (

<section
  id="contact"
  className="
    py-24
    bg-[#273338]
    overflow-hidden
  "
>

  <div
    className="
      max-w-7xl
      mx-auto
      px-6
    "
  >


    <SectionTitle
      title={t("social.title")}
      subtitle={t("social.subtitle")}
    />


    <p
      className="
        text-center
        max-w-3xl
        mx-auto
        text-[#F5F5F5]
        mb-12
      "
    >
      {t("social.description")}
    </p>



    <div
      className="
        grid
        sm:grid-cols-2
        lg:grid-cols-4
        gap-8
      "
    >


      {socialLinks.map((item,index)=>{

        const Icon = icons[item.icon];


        return (

          <motion.a

            key={item.id}

            href={item.url}

            target="_blank"

            rel="noopener noreferrer"


            initial={{
              opacity:0,
              y:50
            }}


            whileInView={{
              opacity:1,
              y:0
            }}


            viewport={{
              once:true
            }}


            transition={{
              duration:0.6,
              delay:index*0.15
            }}


            whileHover={{
              scale:1.07,
              y:-12,
              rotate:1
            }}


            className="
              group
              bg-[#2B5748]
              rounded-3xl
              p-8
              text-center
              border
              border-white/10
              transition
            "

          >



            <div
              className="
                w-20
                h-20
                mx-auto
                rounded-full
                bg-[#2B5748]
                flex
                items-center
                justify-center
                group-hover:bg-[#618764]
                transition
              "
            >

              <Icon
                size={38}
                className="
                  text-[#f5f5f5]
                  group-hover:text-[#dfefce]
                  transition
                "
              />

            </div>





            <h3
              className="
                mt-6
                text-2xl
                font-bold
                text-[#FFFAF3]
              "
            >

              {t(`social.links.${item.icon}.name`)}

            </h3>





            <p
              className="
                mt-4
                text-sm
                text-[#F5F5F5]
                leading-relaxed
              "
            >

              {t(`social.links.${item.icon}.description`)}

            </p>





            <span
              className="
                inline-block
                mt-6
                text-[#ffffff]
                text-sm
              "
            >

              {t("social.follow")}

            </span>



          </motion.a>

        );

      })}


    </div>


  </div>


</section>

);

}


export default SocialMedia;