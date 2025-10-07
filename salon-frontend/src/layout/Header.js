import { motion } from "framer-motion";

export default function Header() {
  return (
    <header style={{ display: "flex", alignItems: "center", padding: "10px" }}>
      <motion.img
        src="/logo.jpg"
        alt="Logo Salón"
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        style={{ width: "60px", marginRight: "15px" }}
      />
      <h1 style={{ color: "#efb810" }}>QUEENS Belleza & Podoestetic - Recompensas</h1>
    </header>
  );
}
