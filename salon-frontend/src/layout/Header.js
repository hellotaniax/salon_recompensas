import { motion } from "framer-motion";

export default function Header({ user, logout }) {
  return (
    <header className="header">
      <motion.img
        src="/logo.jpg"
        alt="Logo Salón"
        className="logo"
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />
      <h1>QUEENS Belleza & Podoestetic - Recompensas</h1>
      {user && (
        <button
          className="logout-btn"
          onClick={logout}
        >
          Cerrar sesión
        </button>
      )}
    </header>
  );
}
