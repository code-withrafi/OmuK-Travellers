import { motion } from "framer-motion";

import { useTranslation } from "react-i18next";

import {
    ChevronLeft,
    ChevronRight
} from "lucide-react";

import {
    EffectCoverflow,
    Navigation,
    Pagination
} from "swiper/modules";

import {
    Swiper,
    SwiperSlide
} from "swiper/react";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";
import "swiper/css/pagination";

import gallery from "../../../data/gallery";

import SectionTitle from "../../../components/ui/SectionTitle";


function Gallery() {


    const { t } = useTranslation();


    return (

        <section

            id="gallery"

            className="
                py-24
                md:py-28
                lg:py-32
                bg-[#273338]
                overflow-hidden
            "

        >

            <SectionTitle

                title={t("gallery.title")}

                subtitle={t("gallery.subtitle")}

            />


            <motion.div

                initial={{
                    opacity: 0,
                    y: 30
                }}

                whileInView={{
                    opacity: 1,
                    y: 0
                }}

                viewport={{
                    once: true,
                    amount: 0.15
                }}

                transition={{
                    duration: 0.7,
                    ease: [0.22, 1, 0.36, 1]
                }}

                className="
                    relative
                    mt-12
                    md:mt-16
                    w-full
                "

            >


                <Swiper

                    modules={[
                        EffectCoverflow,
                        Navigation,
                        Pagination
                    ]}

                    effect="coverflow"

                    centeredSlides={true}

                    grabCursor={true}

                    loop={gallery.length > 2}

                    slidesPerView={1.08}

                    spaceBetween={24}

                    speed={550}

                    watchSlidesProgress={false}

                    allowTouchMove={true}

                    touchRatio={1}

                    touchAngle={45}

                    threshold={5}

                    resistance={true}

                    resistanceRatio={0.65}

                    followFinger={true}

                    longSwipes={true}

                    longSwipesRatio={0.2}

                    longSwipesMs={250}

                    shortSwipes={true}

                    simulateTouch={true}

                    touchStartPreventDefault={false}

                    passiveListeners={true}

                    preventClicks={true}

                    preventClicksPropagation={true}

                    breakpoints={{

                        480: {
                            slidesPerView: 1.15,
                            spaceBetween: 28
                        },

                        640: {
                            slidesPerView: 1.3,
                            spaceBetween: 32
                        },

                        768: {
                            slidesPerView: 1.5,
                            spaceBetween: 38
                        },

                        1024: {
                            slidesPerView: 2.05,
                            spaceBetween: 46
                        },

                        1280: {
                            slidesPerView: 2.35,
                            spaceBetween: 56
                        },

                        1536: {
                            slidesPerView: 2.45,
                            spaceBetween: 64
                        }

                    }}

                    coverflowEffect={{

                        rotate: 0,

                        stretch: 0,

                        depth: 80,

                        modifier: 1.8,

                        slideShadows: false

                    }}

                    pagination={{

                        clickable: true,

                        dynamicBullets: true

                    }}

                    navigation={{

                        nextEl: ".omuk-gallery-next",

                        prevEl: ".omuk-gallery-prev"

                    }}

                    autoplay={false}

                    className="
                        omuk-gallery-swiper
                        !pb-14
                    "

                >


                    {gallery.map((item, index) => (

                        <SwiperSlide

                            key={item.id}

                            className="
                                !h-auto
                            "

                        >

                            {({ isActive }) => (

                                <div

                                    className={`
                                        relative
                                        w-full
                                        aspect-[4/3]
                                        overflow-hidden
                                        rounded-2xl
                                        md:rounded-3xl
                                        bg-[#2B5748]
                                        cursor-grab
                                        active:cursor-grabbing
                                        group
                                        select-none
                                        ${
                                            isActive
                                                ? "opacity-100"
                                                : "opacity-70"
                                        }
                                    `}

                                >


                                    <img

                                        src={item.image}

                                        alt={t(
                                            `gallery.${item.key}.title`
                                        )}

                                        loading={
                                            index === 0
                                                ? "eager"
                                                : "lazy"
                                        }

                                        decoding="async"

                                        draggable={false}

                                        className="
                                            absolute
                                            inset-0
                                            w-full
                                            h-full
                                            object-cover
                                            select-none
                                            pointer-events-none
                                            transition-transform
                                            duration-500
                                            ease-out
                                            group-hover:scale-[1.035]
                                        "

                                    />


                                    <div

                                        className="
                                            absolute
                                            inset-0
                                            bg-gradient-to-t
                                            from-[#273338]
                                            via-[#273338]/10
                                            to-transparent
                                            opacity-[0.78]
                                            pointer-events-none
                                        "

                                    />


                                    <div

                                        className="
                                            absolute
                                            inset-0
                                            bg-gradient-to-r
                                            from-[#273338]/10
                                            via-transparent
                                            to-[#273338]/10
                                            pointer-events-none
                                        "

                                    />


                                    <div

                                        className={`
                                            absolute
                                            left-0
                                            right-0
                                            bottom-0
                                            p-5
                                            sm:p-6
                                            md:p-8
                                            transition-all
                                            duration-500
                                            ease-out
                                            ${
                                                isActive
                                                    ? "opacity-100 translate-y-0"
                                                    : "opacity-0 translate-y-3"
                                            }
                                        `}

                                    >


                                        <h3

                                            className="
                                                font-heading
                                                text-xl
                                                sm:text-2xl
                                                md:text-3xl
                                                font-bold
                                                text-[#FFFAF3]
                                                leading-tight
                                            "

                                        >

                                            {t(
                                                `gallery.${item.key}.title`
                                            )}

                                        </h3>


                                        <p

                                            className="
                                                font-body
                                                mt-1
                                                sm:mt-2
                                                text-sm
                                                sm:text-base
                                                text-[#9CB080]
                                                font-medium
                                            "

                                        >

                                            {t(
                                                `gallery.${item.key}.location`
                                            )}

                                        </p>


                                        <p

                                            className="
                                                font-body
                                                hidden
                                                sm:block
                                                mt-2
                                                md:mt-3
                                                max-w-2xl
                                                text-xs
                                                md:text-sm
                                                leading-relaxed
                                                text-[#F5F5F5]
                                            "

                                        >

                                            {t(
                                                `gallery.${item.key}.description`
                                            )}

                                        </p>


                                    </div>


                                </div>

                            )}

                        </SwiperSlide>

                    ))}


                </Swiper>


                <button

                    type="button"

                    aria-label="Previous gallery image"

                    className="
                        omuk-gallery-prev
                        absolute
                        left-2
                        sm:left-4
                        md:left-6
                        lg:left-10
                        top-1/2
                        -translate-y-1/2
                        z-30
                        flex
                        items-center
                        justify-center
                        w-10
                        h-10
                        sm:w-11
                        sm:h-11
                        md:w-12
                        md:h-12
                        rounded-full
                        bg-[#2B5748]/90
                        text-[#FFFAF3]
                        shadow-xl
                        transition-transform
                        duration-200
                        hover:bg-[#618764]
                        hover:scale-105
                        active:scale-95
                        disabled:opacity-40
                        disabled:pointer-events-none
                    "

                >

                    <ChevronLeft
                        size={22}
                        strokeWidth={1.8}
                    />

                </button>


                <button

                    type="button"

                    aria-label="Next gallery image"

                    className="
                        omuk-gallery-next
                        absolute
                        right-2
                        sm:right-4
                        md:right-6
                        lg:right-10
                        top-1/2
                        -translate-y-1/2
                        z-30
                        flex
                        items-center
                        justify-center
                        w-10
                        h-10
                        sm:w-11
                        sm:h-11
                        md:w-12
                        md:h-12
                        rounded-full
                        bg-[#2B5748]/90
                        text-[#FFFAF3]
                        shadow-xl
                        transition-transform
                        duration-200
                        hover:bg-[#618764]
                        hover:scale-105
                        active:scale-95
                        disabled:opacity-40
                        disabled:pointer-events-none
                    "

                >

                    <ChevronRight
                        size={22}
                        strokeWidth={1.8}
                    />

                </button>


            </motion.div>


        </section>

    );

}


export default Gallery;
