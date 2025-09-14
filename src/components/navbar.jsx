// NavMenu.tsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu } from "lucide-react"; // hamburger icon

const navItems = ["Home", "Services", "About", "Contact"];

export default function NavMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed top-6 right-6 z-50 flex items-center justify-between w-full px-6">
      <div className="flex-shrink-0 ml-8">
        <img
          src="https://shenaas.com/wp-content/uploads/2024/09/logo.svg"
          alt="Logo"
          className="h-10 w-auto"
        />
      </div>

      <div className="flex-shrink-0">
        <button
          onClick={() => setOpen((prev) => !prev)}
          className="p-3 rounded-full  !bg-white text-black shadow-lg"
        >
          <Menu size={28} />
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              key="menu"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.4 }}
              className="absolute top-[-1rem] right-24 flex flex-col md:flex-row gap-4 md:gap-8 bg-white/20 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-xl"
            >
              {navItems.map((item, idx) => (
                <motion.a
                  key={idx}
                  href={`#${item.toLowerCase()}`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-lg font-semibold text-white cursor-pointer"
                >
                  {item}
                </motion.a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
