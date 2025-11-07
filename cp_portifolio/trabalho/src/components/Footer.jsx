import { FaGithub, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="p-4 bg-rose-200 text-center mt-10">
      <div className="flex justify-center gap-4 mb-2">
        <a href="https://github.com/sofiabomeny" target="_blank" rel="noreferrer">
          <FaGithub size={24} />
        </a>
        <a href="https://linkedin.com/in/sofia-bomeny-b3840632a" target="_blank" rel="noreferrer">
          <FaLinkedin size={24} />
        </a>
      </div>
      <p>© 2025 - Desenvolvido por Sofia Viegas Bomeny</p>
    </footer>
  );
}
export default Footer;
