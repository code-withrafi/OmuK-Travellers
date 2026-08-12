import { useState } from "react";

import { Menu, X } from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";

import LanguageSwitcher from "./LanguageSwitcher";

import { useTranslation } from "react-i18next";


function Navbar() {


const [open, setOpen] = useState(false);


const { t, i18n } = useTranslation();



const links = [

{
name: t("navbar.home"),
path: "#",
},

{
name: t("navbar.gallery"),
path: "#gallery",
},

{
name: t("navbar.journeys"),
path: "#journeys",
},

{
name: t("navbar.about"),
path: "#about",
},

{
name: t("navbar.vision"),
path: "#vision",
},

{
name: t("navbar.packages"),
path: "#packages",
},

{
name: t("navbar.contact"),
path: "#contact",
},

];



return (


<motion.nav

initial={{

y:-100

}}

animate={{

y:0

}}

transition={{

duration:0.7

}}

className="
fixed
top-0
left-0
w-full
z-50
bg-[#273338]/70
backdrop-blur-lg
border-b
border-white/10
"

>


<div

className="
max-w-7xl
mx-auto
px-6
py-3
flex
items-center
justify-between
"

>


{/* Logo */}

<div
className="
flex
items-center
gap-3
"
>

<img

src="/Logo/logo2.png"

alt="OmuK Travellers Logo"

className="
h-10
w-10
object-contain
"

/>


<h1

className="
text-xl
font-bold
text-[#FFFAF3]
"

>

OmuK Travellers

</h1>


</div>






{/* Desktop Menu */}


<div

className="
hidden
md:flex
items-center
gap-7
"

>


{


links.map((link)=>(


<motion.a


key={link.name}


href={link.path}


whileHover={{

y:-3

}}


transition={{

duration:0.2

}}


className="
text-[#F5F5F5]
hover:text-[#9CB080]
transition
duration-300
text-sm
"

>


{link.name}


</motion.a>



))


}





<LanguageSwitcher currentLanguage={i18n.language} />


</div>









{/* Mobile Button */}


<button


onClick={()=>setOpen(!open)}


className="
md:hidden
text-[#FFFAF3]
"


>


{


open

?

<X size={28}/>

:

<Menu size={28}/>


}



</button>





</div>









{/* Mobile Menu */}



<AnimatePresence>


{


open && (



<motion.div


initial={{

opacity:0,

height:0

}}


animate={{

opacity:1,

height:"auto"

}}


exit={{

opacity:0,

height:0

}}


className="
md:hidden
bg-[#2B5748]
px-6
py-5
"


>


<div


className="
flex
flex-col
gap-5
"


>


{


links.map((link)=>(



<motion.a


key={link.name}


href={link.path}


onClick={()=>setOpen(false)}


whileHover={{

y:-3

}}


transition={{

duration:0.2

}}


className="
text-[#FFFAF3]
text-base
"


>


{link.name}


</motion.a>



))


}





<LanguageSwitcher currentLanguage={i18n.language}/>



</div>


</motion.div>



)


}



</AnimatePresence>



</motion.nav>



)

}


export default Navbar;