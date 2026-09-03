import { motion } from "framer-motion";

import { useTranslation } from "react-i18next";

import Button from "../../../components/ui/Button";


function Hero() {

    const { t } = useTranslation();


    const scrollToGallery = () => {

        const gallerySection = document.getElementById("gallery");

        if (gallerySection) {

            gallerySection.scrollIntoView({
                behavior: "smooth"
            });

        }

    };


    const particles = [
        { id: 1, left: "8%", top: "20%", size: "2px", duration: 14, delay: 0, drift: 35, rise: 55 },
        { id: 2, left: "15%", top: "65%", size: "3px", duration: 18, delay: 2, drift: -25, rise: 70 },
        { id: 3, left: "22%", top: "35%", size: "1px", duration: 12, delay: 4, drift: 45, rise: 50 },
        { id: 4, left: "30%", top: "80%", size: "2px", duration: 16, delay: 1, drift: -35, rise: 65 },
        { id: 5, left: "38%", top: "25%", size: "3px", duration: 20, delay: 5, drift: 30, rise: 80 },
        { id: 6, left: "45%", top: "55%", size: "1px", duration: 13, delay: 3, drift: -40, rise: 45 },
        { id: 7, left: "52%", top: "15%", size: "2px", duration: 17, delay: 6, drift: 40, rise: 60 },
        { id: 8, left: "58%", top: "75%", size: "3px", duration: 19, delay: 2, drift: -30, rise: 75 },
        { id: 9, left: "64%", top: "40%", size: "1px", duration: 15, delay: 7, drift: 50, rise: 55 },
        { id: 10, left: "70%", top: "20%", size: "2px", duration: 18, delay: 4, drift: -45, rise: 70 },
        { id: 11, left: "76%", top: "60%", size: "3px", duration: 14, delay: 1, drift: 35, rise: 50 },
        { id: 12, left: "82%", top: "30%", size: "1px", duration: 16, delay: 5, drift: -30, rise: 65 },
        { id: 13, left: "88%", top: "70%", size: "2px", duration: 20, delay: 3, drift: 45, rise: 80 },
        { id: 14, left: "94%", top: "45%", size: "3px", duration: 13, delay: 6, drift: -40, rise: 55 },
        { id: 15, left: "5%", top: "48%", size: "1px", duration: 17, delay: 8, drift: 30, rise: 60 },
        { id: 16, left: "12%", top: "85%", size: "2px", duration: 19, delay: 2, drift: -35, rise: 75 },
        { id: 17, left: "20%", top: "10%", size: "3px", duration: 15, delay: 5, drift: 40, rise: 50 },
        { id: 18, left: "28%", top: "50%", size: "1px", duration: 18, delay: 1, drift: -45, rise: 70 },
        { id: 19, left: "35%", top: "70%", size: "2px", duration: 14, delay: 7, drift: 35, rise: 55 },
        { id: 20, left: "42%", top: "40%", size: "3px", duration: 16, delay: 4, drift: -30, rise: 65 },
        { id: 21, left: "48%", top: "90%", size: "1px", duration: 20, delay: 6, drift: 45, rise: 80 },
        { id: 22, left: "55%", top: "30%", size: "2px", duration: 13, delay: 3, drift: -40, rise: 50 },
        { id: 23, left: "62%", top: "85%", size: "3px", duration: 17, delay: 8, drift: 30, rise: 70 },
        { id: 24, left: "68%", top: "50%", size: "1px", duration: 19, delay: 2, drift: -35, rise: 75 },
        { id: 25, left: "74%", top: "10%", size: "2px", duration: 15, delay: 5, drift: 40, rise: 55 },
        { id: 26, left: "80%", top: "80%", size: "3px", duration: 18, delay: 1, drift: -45, rise: 65 },
        { id: 27, left: "86%", top: "55%", size: "1px", duration: 14, delay: 7, drift: 35, rise: 50 },
        { id: 28, left: "92%", top: "15%", size: "2px", duration: 16, delay: 4, drift: -30, rise: 60 },
        { id: 29, left: "18%", top: "45%", size: "3px", duration: 20, delay: 6, drift: 45, rise: 80 },
        { id: 30, left: "33%", top: "15%", size: "1px", duration: 13, delay: 3, drift: -40, rise: 55 },
        { id: 31, left: "47%", top: "65%", size: "2px", duration: 17, delay: 8, drift: 30, rise: 70 },
        { id: 32, left: "61%", top: "25%", size: "3px", duration: 19, delay: 2, drift: -35, rise: 75 },
        { id: 33, left: "77%", top: "45%", size: "1px", duration: 15, delay: 5, drift: 40, rise: 50 },
        { id: 34, left: "89%", top: "85%", size: "2px", duration: 18, delay: 1, drift: -45, rise: 65 },
        { id: 35, left: "97%", top: "35%", size: "3px", duration: 14, delay: 7, drift: 35, rise: 55 }
    ];


    return (

        <section

            id="home"

            className="
                relative
                min-h-screen
                flex
                items-center
                justify-center
                overflow-hidden
                pt-20
            "

        >


            {/* Background */}

            <img

                src="/images/hero.jpg"

                alt="Adventure"

                className="
                    absolute
                    inset-0
                    w-full
                    h-full
                    object-cover
                    object-center
                    md:object-center
                "

            />


            {/* Overlay */}

            <div

                className="
                    absolute
                    inset-0
                    bg-gradient-to-b
                    from-[#273338]/40
                    via-[#273338]/70
                    to-[#273338]
                "

            />


            {/* Cinematic Light Movement */}

            <motion.div

                className="
                    absolute
                    inset-y-0
                    -left-1/2
                    w-1/2
                    z-[1]
                    pointer-events-none
                    bg-gradient-to-r
                    from-transparent
                    via-[#FFFAF3]/[0.035]
                    to-transparent
                    will-change-transform
                "

                animate={{
                    x: ["0%", "400%"]
                }}

                transition={{
                    duration: 14,
                    repeat: Infinity,
                    repeatDelay: 5,
                    ease: "linear"
                }}

            />


            {/* Wind-Drift Particles */}

            <div

                className="
                    absolute
                    inset-0
                    z-[2]
                    pointer-events-none
                    overflow-hidden
                "

            >

                {particles.map((particle) => (

                    <motion.span

                        key={particle.id}

                        className="
                            absolute
                            rounded-full
                            bg-[#9CB080]
                            will-change-transform
                        "

                        style={{
                            left: particle.left,
                            top: particle.top,
                            width: particle.size,
                            height: particle.size
                        }}

                        animate={{

                            x: [
                                0,
                                particle.drift,
                                particle.drift * -0.5,
                                0
                            ],

                            y: [
                                0,
                                -particle.rise,
                                -(particle.rise * 1.4),
                                0
                            ],

                            opacity: [
                                0.1,
                                0.35,
                                0.2,
                                0.1
                            ]

                        }}

                        transition={{

                            duration: particle.duration,
                            delay: particle.delay,
                            repeat: Infinity,
                            ease: "easeInOut"

                        }}

                    />

                ))}

            </div>


            {/* Moving Travel Route */}

            <div

                className="
                    absolute
                    inset-0
                    z-[3]
                    pointer-events-none
                    overflow-hidden
                "

            >

                <svg

                    viewBox="0 0 1200 700"

                    preserveAspectRatio="none"

                    className="
                        absolute
                        inset-0
                        w-full
                        h-full
                    "

                    aria-hidden="true"

                >

                    {/* Route */}

                    <motion.path

                        d="
                            M 80 520
                            C 260 420, 330 260, 500 310
                            S 760 500, 920 280
                            S 1080 180, 1160 100
                        "

                        fill="none"

                        stroke="#9CB080"

                        strokeWidth="1.2"

                        strokeDasharray="4 12"

                        strokeLinecap="round"

                        opacity="0.22"

                        initial={{
                            pathLength: 0
                        }}

                        animate={{
                            pathLength: [0, 1, 1]
                        }}

                        transition={{
                            duration: 8,
                            times: [0, 0.75, 1],
                            repeat: Infinity,
                            repeatDelay: 3,
                            ease: "easeInOut"
                        }}

                    />


                    {/* Moving Airplane */}

                    <motion.text

                        x="0"

                        y="0"

                        fontSize="18"

                        fill="#FFFAF3"

                        opacity="0.75"

                        style={{
                            offsetPath: `
                                path("M 80 520
                                C 260 420, 330 260, 500 310
                                S 760 500, 920 280
                                S 1080 180, 1160 100")
                            `,
                            offsetRotate: "auto",
                            willChange: "offset-distance"
                        }}

                        initial={{
                            offsetDistance: "0%"
                        }}

                        animate={{
                            offsetDistance: "100%"
                        }}

                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            repeatDelay: 3,
                            ease: "easeInOut"
                        }}

                    >

                        ✈

                    </motion.text>

                </svg>

            </div>


            {/* Content */}

            <motion.div

                initial={{
                    opacity: 0,
                    y: 50
                }}

                animate={{
                    opacity: 1,
                    y: 0
                }}

                transition={{
                    duration: 1
                }}

                className="
                    relative
                    z-10
                    text-center
                    px-5
                    sm:px-6
                    max-w-4xl
                    mx-auto
                "

            >


                <h1

                    className="
                        font-heading
                        text-4xl
                        sm:text-5xl
                        md:text-7xl
                        font-bold
                        text-[#FFFAF3]
                        tracking-wide
                        leading-tight
                    "

                >

                    {t("brand.name")}

                </h1>


                <p

                    className="
                        font-elegant
                        mt-6
                        sm:mt-8
                        text-xl
                        sm:text-2xl
                        md:text-4xl
                        font-medium
                        text-[#F5F5F5]
                        leading-relaxed
                    "

                >

                    {t("hero.subtitle")}

                </p>


                <div

                    className="
                        font-body
                        mt-8
                        sm:mt-10
                        flex
                        justify-center
                    "

                >

                    <Button

                        onClick={scrollToGallery}

                        className="
                            w-full
                            sm:w-auto
                        "

                    >

                        {t("hero.button")}

                    </Button>

                </div>


            </motion.div>


        </section>

    );

}


export default Hero;

