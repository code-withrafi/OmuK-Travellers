import { motion } from "framer-motion";

import { useTranslation } from "react-i18next";

import packages from "../../../data/packages";

import SectionTitle from "../../../components/ui/SectionTitle";


function Packages(){


const {t}=useTranslation();




return (


<section

id="packages"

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

title={t("packages.title")}

subtitle={t("packages.subtitle")}

/>





<div

className="
mt-12
grid
sm:grid-cols-2
lg:grid-cols-4
gap-6
"

>



{


packages.map((item,index)=>(



<motion.div


key={item.id}



initial={{

opacity:0,

y:60

}}



whileInView={{

opacity:1,

y:0

}}



viewport={{

once:true

}}



transition={{

duration:0.7,

delay:index*0.15

}}



whileHover={{

y:-10

}}



className="

bg-[#2B5748]/40

backdrop-blur-xl

rounded-3xl

overflow-hidden

border

border-white/10

shadow-xl

"

>


{/* Image */}


<div

className="
relative
h-[180px]
overflow-hidden
"

>


<motion.img


src={item.image}


alt={t(`packages.${item.key}.title`)}



whileHover={{

scale:1.08

}}



transition={{

duration:0.7

}}



className="

w-full

h-full

object-cover

"

/>


</div>







{/* Content */}


<div

className="
p-6
"

>


<h3

className="

font-heading

text-2xl

font-bold

text-[#FFFAF3]

leading-tight

"

>


{t(`packages.${item.key}.title`)}


</h3>







<div

className="
mt-4
space-y-2
"

>



<p

className="

font-body

text-[#9CB080]

font-semibold

text-sm

"

>


{t(`packages.${item.key}.${item.locationKey}`)}


</p>






<p

className="

font-body

text-[#F5F5F5]

text-sm

"

>


{t(`packages.${item.key}.${item.durationKey}`)}


</p>



</div>









<p

className="

font-body

mt-5

text-[#F5F5F5]

leading-relaxed

text-sm

"

>


{t(`packages.${item.key}.description`)}


</p>





</div>






</motion.div>



))

}



</div>





</div>


</section>


)


}



export default Packages;
