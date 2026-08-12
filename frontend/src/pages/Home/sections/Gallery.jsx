import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useRef } from "react";

import { ChevronLeft, ChevronRight } from "lucide-react";

import gallery from "../../../data/gallery";

import SectionTitle from "../../../components/ui/SectionTitle";

import AnimatedCard from "../../../components/ui/AnimatedCard";


function Gallery() {


const { t } = useTranslation();


const galleryRef = useRef(null);



const scrollLeft = () => {

  if (galleryRef.current) {

    galleryRef.current.scrollBy({

      left:-400,

      behavior:"smooth"

    });

  }

};



const scrollRight = () => {

  if (galleryRef.current) {

    galleryRef.current.scrollBy({

      left:400,

      behavior:"smooth"

    });

  }

};




return (

<section i

id="gallery"

className="
py-24
bg=[#273338]
overflow-hidden
"
>


{/* Section Title */}

<SectionTitle

title={t("gallery.title")}

subtitle={t("gallery.subtitle")}

/>




<div

className="
relative
mt-12
"

>



{/* Left Button */}

<button

onClick={scrollLeft}

className="
absolute
left-2
top-1/2
-translate-y-1/2
z-20
bg-[#2B5748]
text-[#FFFAF3]
p-3
rounded-full
shadow-lg
hover:scale-110
transition
"

>

<ChevronLeft size={28}/>

</button>





{/* Right Button */}

<button

onClick={scrollRight}

className="
absolute
right-2
top-1/2
-translate-y-1/2
z-20
bg-[#2B5748]
text-[#FFFAF3]
p-3
rounded-full
shadow-lg
hover:scale-110
transition
"

>

<ChevronRight size={28}/>

</button>





{/* Left Fade */}

<div

className="
pointer-events-none
absolute
left-0
top-0
bottom-0
w-24
z-10
bg-gradient-to-r
from-[#273338]
to-transparent
"

/>




{/* Right Fade */}

<div

className="
pointer-events-none
absolute
right-0
top-0
bottom-0
w-24
z-10
bg-gradient-to-l
from-[#273338]
to-transparent
"

/>





<div

ref={galleryRef}

className="
flex
gap-8
overflow-x-auto
scroll-smooth
snap-x
snap-mandatory
pb-6

[&::-webkit-scrollbar]:hidden
[-ms-overflow-style:none]
[scrollbar-width:none]

"

>




{gallery.map((item)=>(


<AnimatedCard key={item.id}>


<motion.div


whileHover={{

scale:1.05

}}


transition={{

duration:0.4

}}


className="
relative
overflow-hidden
rounded-3xl
group
h-[250px]
w-[350px]
flex-shrink-0
cursor-pointer
snap-start
"


>



<motion.img


src={item.image}


alt={t(`gallery.${item.key}.title`)}



whileHover={{

scale:1.12

}}


transition={{

duration:0.8,

ease:"easeOut"

}}



className="
w-full
h-full
object-cover
"


/>





<motion.div


initial={{

opacity:0.4

}}



whileHover={{

opacity:0.8

}}



transition={{

duration:0.5

}}



className="
absolute
inset-0
bg-gradient-to-t
from-[#273338]
via-transparent
to-transparent
"


/>







<motion.div


initial={{

y:30,

opacity:0

}}



whileHover={{

y:0,

opacity:1

}}



transition={{

duration:0.5

}}



className="
absolute
bottom-0
left-0
right-0
p-6
"


>



<h3


className="
text-2xl
font-bold
text-[#FFFAF3]
"


>

{t(`gallery.${item.key}.title`)}


</h3>





<p


className="
mt-2
text-[#f2f4f0]
font-medium
"


>

{t(`gallery.${item.key}.location`)}


</p>





<p


className="
mt-3
text-[#F5F5F5]
text-sm
leading-relaxed
"


>

{t(`gallery.${item.key}.description`)}


</p>




</motion.div>





</motion.div>



</AnimatedCard>



))}




</div>



</div>



</section>

);

}


export default Gallery;