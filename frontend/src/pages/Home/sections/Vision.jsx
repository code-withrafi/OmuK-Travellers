import { motion } from "framer-motion";

import { useTranslation } from "react-i18next";

import vision from "../../../data/vision";

import SectionTitle from "../../../components/ui/SectionTitle";


function Vision(){

const { t } = useTranslation();


return (

<section

  id="vision"

  className="
    py-24
    bg-[#2B5748]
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



    {/* Section Title */}

    <SectionTitle

      title={t("vision.title")}

      subtitle={t("vision.subtitle")}

    />





    {/* Vision Cards */}

    <div

      className="
        mt-12
        grid
        md:grid-cols-2
        lg:grid-cols-4
        gap-8
      "

    >



      {


        vision.map((item,index)=>{


          const Icon = item.icon;



          return (



            <motion.div


              key={item.id}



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

                delay:index * 0.1

              }}



              whileHover={{

                y:-10

              }}



              className="

                bg-[#273338]/80

                backdrop-blur-xl

                border

                border-white/10

                rounded-3xl

                p-7

                text-center

                shadow-xl

              "



            >




              {/* Icon */}


              <div

                className="
                  flex
                  justify-center
                  mb-5
                "

              >


                <div

                  className="
                    w-20
                    h-20
                    rounded-full
                    bg-[#2B5748]
                    flex
                    items-center
                    justify-center
                  "

                >


                  <Icon

                    size={42}

                    className="
                      text-[#9CB080]
                    "

                  />


                </div>


              </div>







              {/* Title */}


              <h3

                className="
                  font-heading
                  text-2xl
                  font-bold
                  text-[#FFFAF3]
                "

              >


                {t(`vision.${item.key}.title`)}


              </h3>







              {/* Tagline */}


              <p

                className="
                  font-elegant
                  mt-3
                  text-[#9CB080]
                  font-semibold
                "

              >


                {t(`vision.${item.key}.tagline`)}


              </p>








              {/* Description */}


              <p

                className="
                  font-body
                  mt-5
                  text-[#F5F5F5]
                  text-sm
                  leading-relaxed
                "

              >


                {t(`vision.${item.key}.description`)}


              </p>





            </motion.div>



          )


        })


      }



    </div>



  </div>



</section>


)

}


export default Vision;
