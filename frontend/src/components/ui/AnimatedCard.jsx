import { motion } from "framer-motion";

import { scaleIn } from "../animations/variants";


function AnimatedCard({
children
}){


return (

<motion.div

variants={scaleIn}

initial="hidden"

whileInView="show"

viewport={{

once:true,

amount:0.2

}}

>

{children}

</motion.div>

)

}


export default AnimatedCard;