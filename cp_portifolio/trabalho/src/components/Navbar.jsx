import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 bg-rose-200 shadow-md">
      <h1 className="text-lg font-bold text-gray-800">Sofia Bomeny</h1>
      <div className="flex gap-6 font-medium">
        <Link to="/" className="hover:text-rose-600 transition">Início</Link>
        <Link to="/projects" className="hover:text-rose-600 transition">Projetos</Link>
        <Link to="/contact" className="hover:text-rose-600 transition">Contato</Link>
      </div>
    </nav>
  );
}
export default Navbar;
