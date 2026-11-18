import { motion } from "framer-motion";

export default function SectionBlobs({ variant = "pink", fruits = [] }) {
  return (
    <div className={`section-blobs blobs-${variant}`} aria-hidden="true">
      <span className="blob blob-a" />
      <span className="blob blob-b" />
      <span className="blob blob-c" />
      {fruits.map((f, i) => (
        <motion.span
          key={i}
          className="float"
          style={{ top: f.top, left: f.left, right: f.right, fontSize: f.size || "1.8rem" }}
          animate={{ y: [0, -16, 0], rotate: [0, i % 2 ? -10 : 10, 0] }}
          transition={{ duration: 6 + (i % 3), repeat: Infinity, ease: "easeInOut", delay: f.delay || i * 0.5 }}
        >
          {f.emoji}
        </motion.span>
      ))}
    </div>
  );
}
