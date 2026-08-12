import { motion } from "framer-motion";


function MotionWrapper({

children,

variants,

className="",

delay=0,

amount=0.2

}){


return (

<motion.div

variants={variants}

initial="hidden"

whileInView="show"

viewport={{

once:true,

amount

}}

transition={{

delay

}}

className={className}

>

{children}

</motion.div>

)

}


export default MotionWrapper;