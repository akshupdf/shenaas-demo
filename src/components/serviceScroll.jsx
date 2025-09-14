import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";

export default function ServicesScroll({ title, desc, img, bg, setCurrentBg }) {
  const ref = useRef(null);
  const inView = useInView(ref, { threshold: 0.5 });

  useEffect(() => {
    if (inView) setCurrentBg(bg);
  }, [inView, bg, setCurrentBg]);

  return (
    <motion.div
      ref={ref}
      className="h-screen flex flex-col items-center justify-center mx-6"
      initial={{ opacity: 0, y: 100 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 100 }}
      transition={{ duration: 0.8 }}
    >
      <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-3xl p-10 shadow-lg w-full py-20 flex">
        <motion.img
          src={img}
          alt={title}
          className="w-[40rem] h-[30rem] mx-auto mb-6 drop-shadow-2xl rounded-2xl"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={
            inView ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }
          }
          transition={{ duration: 0.8 }}
        />
        <div className="flex flex-col justify-center items-start p-[4rem]">
          <h2 className="text-5xl font-extrabold text-white mb-2">{title}</h2>
          <p className="text-lg text-gray-400 mb-4">{desc}</p>

          <button className="px-8 py-3 rounded-full !bg-white text-black font-semibold shadow-lg   transition">
            Know More
          </button>
        </div>
      </div>
    </motion.div>
  );
}
