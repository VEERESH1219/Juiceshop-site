import { motion } from "framer-motion";
import { waLink } from "../utils/whatsapp.js";
import { WhatsAppIcon } from "./Hero.jsx";

export default function WhatsAppFab() {
  return (
    <motion.a
      href={waLink("Hi!")}
      target="_blank"
      rel="noreferrer"
      className="fab-whatsapp"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.92 }}
    >
      <WhatsAppIcon />
    </motion.a>
  );
}
