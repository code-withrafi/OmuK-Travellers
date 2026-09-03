import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { X, MapPin, Calendar } from "lucide-react";

import tours from "../../../data/tours";
import SectionTitle from "../../../components/ui/SectionTitle";


function FeaturedJourney() {

    const { t } = useTranslation();
    const [selectedTour, setSelectedTour] = useState(null);

    const closeModal = () => setSelectedTour(null);


    return (

        <section
            id="journeys"
            className="
                py-24 md:py-28 lg:py-32
                bg-[#2B5748]
                overflow-hidden
            "
        >

            <div
                className="
                    max-w-7xl mx-auto
                    px-5 sm:px-6 lg:px-8
                "
            >

                <SectionTitle
                    title={t("journeys.title")}
                    subtitle={t("journeys.subtitle")}
                />


                <div
                    className="
                        mt-12 md:mt-16
                        flex flex-wrap justify-center
                        gap-6 lg:gap-8
                    "
                >

                    {tours.map((tour, index) => (

                        <motion.article
                            key={tour.id}
                            initial={{
                                opacity: 0,
                                y: 50,
                                scale: 0.96
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0,
                                scale: 1
                            }}
                            viewport={{
                                once: true,
                                amount: 0.15
                            }}
                            transition={{
                                duration: 0.7,
                                delay: index * 0.08,
                                ease: [0.22, 1, 0.36, 1]
                            }}
                            whileHover={{ y: -8 }}
                            onClick={() => setSelectedTour(tour)}
                            className="
                                group relative
                                w-full max-w-[280px]
                                overflow-hidden rounded-3xl
                                bg-[#273338]
                                border border-white/10
                                shadow-xl cursor-pointer
                            "
                        >

                            <div
                                className="
                                    relative aspect-[4/3]
                                    overflow-hidden
                                "
                            >

                                <motion.img
                                    src={tour.image}
                                    alt={t(`journeys.${tour.key}.title`)}
                                    loading={index === 0 ? "eager" : "lazy"}
                                    draggable={false}
                                    whileHover={{ scale: 1.08 }}
                                    transition={{
                                        duration: 0.8,
                                        ease: [0.22, 1, 0.36, 1]
                                    }}
                                    className="
                                        absolute inset-0
                                        w-full h-full
                                        object-cover select-none
                                    "
                                />

                                <div
                                    className="
                                        absolute inset-0
                                        bg-gradient-to-t
                                        from-[#273338]
                                        via-transparent
                                        to-transparent
                                    "
                                />

                                <div
                                    className="
                                        absolute top-4 left-4
                                        px-3 py-1.5
                                        rounded-full
                                        bg-[#273338]/75
                                        backdrop-blur-md
                                        text-[#9CB080]
                                        text-[10px] font-semibold
                                        uppercase tracking-wider
                                    "
                                >
                                    {t(`journeys.${tour.key}.location`)}
                                </div>

                            </div>


                            <div className="p-5">

                                <div
                                    className="
                                        flex items-center gap-2
                                        text-[#9CB080]
                                        text-xs font-semibold
                                        font-body
                                    "
                                >
                                    <Calendar size={13} />
                                    {tour.year}
                                </div>


                                <h3
                                    className="
                                        mt-2
                                        font-heading
                                        text-xl font-bold
                                        text-[#FFFAF3]
                                        leading-tight
                                    "
                                >
                                    {t(`journeys.${tour.key}.title`)}
                                </h3>


                                <p
                                    className="
                                        mt-2
                                        font-body
                                        text-sm
                                        text-[#F5F5F5]/70
                                        line-clamp-2
                                    "
                                >
                                    {t(`journeys.${tour.key}.description`)}
                                </p>


                                <motion.p
                                    whileHover={{ x: 4 }}
                                    transition={{ duration: 0.2 }}
                                    className="
                                        mt-4
                                        font-body
                                        text-xs font-semibold
                                        text-[#9CB080]
                                        uppercase tracking-wider
                                    "
                                >
                                    {t("journeys.button")} →
                                </motion.p>

                            </div>

                        </motion.article>

                    ))}

                </div>

            </div>


            <AnimatePresence>

                {selectedTour && (

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeModal}
                        className="
                            fixed inset-0 z-[9998]
                            flex items-center justify-center
                            p-4 sm:p-6
                            bg-black/70 backdrop-blur-md
                        "
                    >

                        <motion.div
                            initial={{
                                opacity: 0,
                                scale: 0.94,
                                y: 20
                            }}
                            animate={{
                                opacity: 1,
                                scale: 1,
                                y: 0
                            }}
                            exit={{
                                opacity: 0,
                                scale: 0.94,
                                y: 20
                            }}
                            transition={{
                                duration: 0.4,
                                ease: [0.22, 1, 0.36, 1]
                            }}
                            onClick={(e) => e.stopPropagation()}
                            className="
                                relative w-full max-w-4xl
                                max-h-[90vh] overflow-hidden
                                rounded-3xl
                                bg-[#273338]
                                border border-white/10
                                shadow-2xl
                                flex flex-col md:flex-row
                            "
                        >

                            <motion.button
                                type="button"
                                onClick={closeModal}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                className="
                                    absolute top-4 right-4 z-20
                                    w-10 h-10
                                    flex items-center justify-center
                                    rounded-full
                                    bg-[#273338]/80
                                    backdrop-blur-md
                                    text-[#FFFAF3]
                                    hover:bg-[#618764]
                                    transition duration-300
                                    cursor-pointer
                                "
                            >
                                <X size={20} />
                            </motion.button>


                            <div
                                className="
                                    relative w-full md:w-1/2
                                    aspect-[4/3] md:aspect-auto
                                    min-h-[280px] md:min-h-[500px]
                                "
                            >

                                <img
                                    src={selectedTour.image}
                                    alt={t(
                                        `journeys.${selectedTour.key}.title`
                                    )}
                                    className="
                                        absolute inset-0
                                        w-full h-full object-cover
                                    "
                                />

                                <div
                                    className="
                                        absolute inset-0
                                        bg-gradient-to-t
                                        from-[#273338]/70
                                        to-transparent
                                    "
                                />

                            </div>


                            <div
                                className="
                                    flex flex-col
                                    w-full md:w-1/2
                                    p-6 sm:p-8 md:p-10
                                    overflow-y-auto
                                "
                            >

                                <div
                                    className="
                                        flex items-center gap-3
                                        pb-5
                                        border-b border-white/10
                                    "
                                >

                                    <div
                                        className="
                                            w-10 h-10 rounded-full
                                            bg-[#618764]
                                            flex items-center justify-center
                                        "
                                    >
                                        <MapPin
                                            size={18}
                                            className="text-[#FFFAF3]"
                                        />
                                    </div>


                                    <div>

                                        <p
                                            className="
                                                font-body
                                                text-[#9CB080]
                                                text-xs font-semibold
                                                uppercase tracking-wider
                                            "
                                        >
                                            {t(
                                                `journeys.${selectedTour.key}.location`
                                            )}
                                        </p>

                                        <p
                                            className="
                                                mt-0.5 font-body
                                                text-[#F5F5F5]/60 text-xs
                                            "
                                        >
                                            {selectedTour.year}
                                        </p>

                                    </div>

                                </div>


                                <h2
                                    className="
                                        mt-7
                                        font-heading
                                        text-3xl sm:text-4xl
                                        font-bold
                                        text-[#FFFAF3]
                                        leading-tight
                                    "
                                >
                                    {t(
                                        `journeys.${selectedTour.key}.title`
                                    )}
                                </h2>


                                <p
                                    className="
                                        mt-5
                                        font-body
                                        text-[#F5F5F5]/80
                                        text-sm sm:text-base
                                        leading-relaxed
                                    "
                                >
                                    {t(
                                        `journeys.${selectedTour.key}.description`
                                    )}
                                </p>


                                <div className="mt-auto pt-8">

                                    <div className="h-px bg-white/10" />

                                    <p
                                        className="
                                            mt-5 font-body
                                            text-[#9CB080]
                                            text-xs font-semibold
                                            uppercase tracking-[0.2em]
                                        "
                                    >
                                        OmuK Travellers
                                    </p>

                                </div>

                            </div>

                        </motion.div>

                    </motion.div>

                )}

            </AnimatePresence>

        </section>

    );

}


export default FeaturedJourney;
