import { FaGithub, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-black text-white py-6 text-center">
      <p className="mb-3">© {new Date().getFullYear()} Rajeshwari | All Rights Reserved</p>
      
      <div className="flex justify-center space-x-4">
        <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400">
          <FaGithub size={24} />
        </a>
        <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400">
          <FaLinkedin size={24} />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
