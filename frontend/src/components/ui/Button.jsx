
import { motion } from "framer-motion";


function Button({ children, onClick, className = "" }) {

  return (

    <motion.button

      onClick={onClick}

      whileHover={{
        scale: 1.05,
        boxShadow: "0px 10px 30px rgba(0,0,0,0.25)",
      }}

      whileTap={{
        scale: 0.95,
      }}

      className={`
        relative
        overflow-hidden
        group
        px-8
        py-3
        rounded-full
        bg-[#618764]
        text-[#FFFAF3]
        font-semibold
        transition
        duration-300
        hover:bg-[#9CB080]
        hover:text-[#273338]
        ${className}
      `}

    >

      <span className="relative z-10">
        {children}
      </span>


      {/* Lightweight Shimmer */}

      <span
        className="
          pointer-events-none
          absolute
          inset-0
          -translate-x-full
          bg-gradient-to-r
          from-transparent
          via-white/20
          to-transparent
          skew-x-[-20deg]
          group-hover:translate-x-full
          transition-transform
          duration-700
          ease-out
        "
      />


    </motion.button>

  );

}


export default Button;
