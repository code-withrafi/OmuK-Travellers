import { motion } from "framer-motion";

import { useState } from "react";

import { useTranslation } from "react-i18next";

import tours from "../../../data/tours";

import SectionTitle from "../../../components/ui/SectionTitle";


function FeaturedJourney() {


const { t } = useTranslation();


const [expanded, setExpanded] = useState({});



const toggleDescription = (id) => {

setExpanded((prev)=>({

...prev,

[id]: !prev[id]

}));

};



return (


<section

  id="journeys"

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


<SectionTitle

title={t("journeys.title")}

subtitle={t("journeys.subtitle")}

/>





<div

className="
mt-12
space-y-20
"

>


{


tours.map((tour,index)=>{


const isExpanded = expanded[tour.id];



return (



<motion.div


key={tour.id}


initial={{

opacity:0,

x:index % 2 === 0 ? -80 : 80

}}



whileInView={{

opacity:1,

x:0

}}



viewport={{

once:true,

amount:0.2

}}



transition={{

duration:0.8,

ease:"easeOut"

}}



className="
grid
md:grid-cols-2
gap-8
lg:gap-10
items-center
"



>





{/* Image */}



<div

className="
relative
overflow-hidden
rounded-3xl
h-[320px]
sm:h-[400px]
md:h-[450px]
group
"

>


<motion.img


src={tour.image}


alt={t(`journeys.${tour.key}.title`)}


whileHover={{

scale:1.08

}}


transition={{

duration:0.7,

ease:"easeOut"

}}


className="
w-full
h-full
object-cover
"


/>



<div

className="
absolute
inset-0
bg-gradient-to-t
from-[#273338]
via-transparent
to-transparent
pointer-events-none
"

/>


</div>









{/* Content */}



<div


className="
bg-[#273338]/70
backdrop-blur-lg
p-6
sm:p-8
lg:p-10
rounded-3xl
border
border-white/10
"



>



<p

className="
text-[#9CB080]
uppercase
tracking-[0.2em]
text-xs
sm:text-sm
font-semibold
"

>


{t(`journeys.${tour.key}.location`)}

{" • "}

{tour.year}


</p>






<h3


className="
mt-4
text-3xl
sm:text-4xl
lg:text-5xl
font-bold
text-[#FFFAF3]
leading-tight
"


>


{t(`journeys.${tour.key}.title`)}


</h3>








{/* Expandable Description */}



<p


className={`

mt-5

text-[#F5F5F5]

leading-relaxed

text-base

sm:text-lg

transition-all

duration-500

${

isExpanded

?

""

:

"line-clamp-3"

}

`}


>


{t(`journeys.${tour.key}.description`)}


</p>







{/* View More Button */}



<motion.button


onClick={()=>toggleDescription(tour.id)}



whileHover={{

scale:1.04

}}



whileTap={{

scale:0.97

}}



transition={{

duration:0.2

}}



className="
mt-8
px-7
py-3
rounded-full
bg-[#618764]
text-[#FFFAF3]
hover:bg-[#9CB080]
hover:text-[#273338]
transition
duration-300
font-semibold
cursor-pointer
"

>


{

isExpanded

?

t("journeys.less")

:

t("journeys.button")

}



</motion.button>





</div>





</motion.div>



)


})


}



</div>



</div>



</section>


)

}



export default FeaturedJourney;