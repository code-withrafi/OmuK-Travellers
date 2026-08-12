import { motion } from "framer-motion";

import { useTranslation } from "react-i18next";

import Button from "../../../components/ui/Button";



function Hero() {


const { t } = useTranslation();




const scrollToGallery = () => {


const gallerySection = document.getElementById("gallery");


if (gallerySection) {


gallerySection.scrollIntoView({

behavior:"smooth"

});


}


};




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







{/* Content */}



<motion.div



initial={{


opacity:0,


y:50


}}




animate={{


opacity:1,


y:0


}}




transition={{


duration:1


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
mt-6
sm:mt-8
text-lg
sm:text-xl
md:text-3xl
text-[#F5F5F5]
leading-relaxed
"

>



{t("hero.subtitle")}



</p>









<div


className="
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