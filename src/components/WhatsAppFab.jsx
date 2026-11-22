import { motion } from "framer-motion";
import { waLink } from "../utils/whatsapp.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { WhatsAppIcon } from "./Hero.jsx";

export default function WhatsAppFab() {
  const { t } = useLanguage();
  return (
    <motion.a
      href={waLink("Hi!")}
      target="_blank"
      rel="noreferrer"
      className="fab-whatsapp"
      aria-label={t("whatsappAria")}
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
