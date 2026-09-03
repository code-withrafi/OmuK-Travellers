import { motion } from "framer-motion";


function MotionWrapper({
  children,
  variants,
  className = "",
  delay = 0,
  amount = 0.2
}) {

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{
        once: true,
        amount
      }}
      transition={{
        delay,
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1]
      }}
      className={className}
    >
      {children}
    </motion.div>
  );

}


export default MotionWrapper;
