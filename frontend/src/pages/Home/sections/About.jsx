import { motion } from "framer-motion";

import { useTranslation } from "react-i18next";


function About() {


  const { t } = useTranslation();



  return (


    <section

      id="about"

      className="
        py-24
        bg-[#273338]
        overflow-hidden
      "

    >


      <div

        className="
          max-w-6xl
          mx-auto
          px-6
        "

      >



        <div

          className="
            grid
            md:grid-cols-2
            gap-8
            md:gap-10
            items-center
          "

        >



          {/* Story */}

          <motion.div


            className="
              order-1
              md:order-2
              bg-[#2B5748]/40
              backdrop-blur-xl
              rounded-4xl
              p-5
              sm:p-4
              md:p-7
              border
              border-white/10
            "


            initial={{
              opacity: 0,
              x: 80
            }}


            whileInView={{
              opacity: 1,
              x: 0
            }}


            viewport={{
              once: true
            }}


            transition={{
              duration: 0.8
            }}


          >



            <p

              className="
                font-body
                text-[#9CB080]
                uppercase
                tracking-[0.3em]
                text-sm
              "

            >

              {t("about.subtitle")}


            </p>





            <h2

              className="
                font-heading
                mt-4
                text-3xl
                sm:text-4xl
                md:text-5xl
                font-bold
                text-[#FFFAF3]
                leading-tight
              "

            >

              {t("about.title")}


            </h2>





            <div

              className="
                mt-5
                flex
                items-center
                gap-3
              "

            >

              <div

                className="
                  w-12
                  h-[2px]
                  bg-[#9CB080]
                "

              />


              <p

                className="
                  font-body
                  text-[#9CB080]
                  font-semibold
                "

              >

                {t("about.founded")}


              </p>


            </div>





            <p

              className="
                font-body
                mt-5
                text-[#F5F5F5]
                leading-relaxed
                text-base
                sm:text-lg
              "

            >

              {t("about.description")}


            </p>





            <p

              className="
                font-elegant
                mt-5
                italic
                text-[#9CB080]
                text-lg
                sm:text-xl
                font-medium
              "

            >

              "{t("about.mission")}"


            </p>



          </motion.div>







          {/* Image */}

          <motion.div


            className="
              order-2
              md:order-1
            "


            initial={{
              opacity: 0,
              x: -80
            }}


            whileInView={{
              opacity: 1,
              x: 0
            }}


            viewport={{
              once: true
            }}


            transition={{
              duration: 0.8
            }}


          >


            <img


              src="/images/about.jpg"


              alt="OmuK Travellers Community"


              className="
                rounded-3xl
                w-full
                h-[280px]
                sm:h-[340px]
                md:h-[410px]
                object-cover
              "


            />


          </motion.div>





        </div>



      </div>



    </section>


  );


}


export default About;
