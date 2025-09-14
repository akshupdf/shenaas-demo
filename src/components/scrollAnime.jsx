import { useState } from "react";
import { motion } from "framer-motion";
import ServicesScroll from "./serviceScroll";

const sections = [
  {
    id: 1,
    title: "Brand strategy and art direction",
    desc: "Your brand's story deserves to be told beautifully...",
    bg: "#e6edff",
    img: "https://papirux.com/wp-content/uploads/2023/10/branding.jpg",
  },
  {
    id: 2,
    title: "Website design and development",
    desc: "Our agile development delivers scalable solutions...",
    bg: "#310c7f",
    img: "https://www.mbloo.com/wp-content/uploads/2022/03/Web-Design-Development.jpg",
  },
  {
    id: 3,
    title: "Content creation and campaigns",
    desc: "We create compelling brand stories and marketing...",
    bg: "#faab4f",
    img: "https://ksa.masarib.net/wp-content/uploads/2023/10/web-design-team-graphic-wide-1024x482.jpg",
  },
];

export default function ServicesPage() {
  const [currentBg, setCurrentBg] = useState(sections[0].bg);

  return (
    <div className="relative w-full">
      {/* Fixed BG */}
      <motion.div
        className="fixed inset-0 -z-10"
        animate={{ backgroundColor: currentBg }}
        transition={{ duration: 0.8 }}
      />

      {/* Sections */}
      {sections.map((s) => (
        <ServicesScroll key={s.id} {...s} setCurrentBg={setCurrentBg} />
      ))}
    </div>
  );
}
