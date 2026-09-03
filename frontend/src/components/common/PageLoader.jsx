import { motion } from "framer-motion";


function PageLoader() {

    const delays = [
        0,
        0.12,
        0.24,
        0.36,
        0.48,
        0.6
    ];


    const smoothEase = [0.22, 1, 0.36, 1];


    return (

        <div
            className="
                fixed
                inset-0
                z-[9999]
                flex
                flex-col
                items-center
                justify-center
                bg-[#273338]
            "
        >

            {/* OmuK Travellers */}

            <motion.div
                className="
                    mb-8
                    text-center
                "
                initial={{
                    opacity: 0,
                    y: 18
                }}
                animate={{
                    opacity: 1,
                    y: 0
                }}
                transition={{
                    duration: 0.9,
                    ease: smoothEase
                }}
            >

                {/* OmuK */}

                <motion.h1
                    initial={{
                        opacity: 0,
                        y: 18,
                        scale: 0.97,
                        letterSpacing: "0.08em"
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        letterSpacing: "0.18em"
                    }}
                    transition={{
                        duration: 1.1,
                        ease: smoothEase
                    }}
                    className="
                        font-heading
                        text-2xl
                        sm:text-3xl
                        md:text-4xl
                        font-semibold
                        text-[#FFFAF3]
                    "
                >
                    OmuK
                </motion.h1>


                {/* Travellers */}

                <motion.p
                    initial={{
                        opacity: 0,
                        y: 8,
                        letterSpacing: "0.2em"
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                        letterSpacing: "0.35em"
                    }}
                    transition={{
                        delay: 0.3,
                        duration: 0.9,
                        ease: smoothEase
                    }}
                    className="
                        font-body
                        mt-2
                        text-[10px]
                        sm:text-xs
                        text-[#9CB080]
                    "
                >
                    TRAVELLERS
                </motion.p>

            </motion.div>


            {/* Loader */}

            <div
                className="
                    grid
                    grid-cols-3
                    gap-[5px]
                    w-[70px]
                    h-[70px]
                "
            >

                {delays.map((delay, index) => (

                    <motion.span
                        key={index}
                        className="
                            w-full
                            h-full
                            bg-[#9CB080]
                            will-change-transform
                        "
                        initial={{
                            opacity: 0.25,
                            scale: 0.65
                        }}
                        animate={{
                            opacity: [0.25, 1, 0.25],
                            scale: [0.65, 1, 0.65]
                        }}
                        transition={{
                            duration: 1.2,
                            delay,
                            repeat: Infinity,
                            repeatType: "loop",
                            ease: "easeInOut"
                        }}
                    />

                ))}

            </div>

        </div>

    );

}


export default PageLoader;
