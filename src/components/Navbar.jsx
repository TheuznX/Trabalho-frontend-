import { NavLink } from 'react-router-dom';
import { useState } from 'react';
import { useUsers } from '../context/UserContext';
import { Home, UserPlus, List, Info, LogIn } from 'lucide-react';
import '../styles/navbar.css';

export default function Navbar() {
  const { usuarios } = useUsers();
  const [aberto, setAberto] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="navbar-logo">
          <span className="logo-mark">U</span>
          <span className="logo-texto">UserHub</span>
        </NavLink>

        <button
          className={`hamburger ${aberto ? 'open' : ''}`}
          onClick={() => setAberto((v) => !v)}
          aria-label="Abrir menu"
        >
          <span /><span /><span />
        </button>

        <nav className={`navbar-nav ${aberto ? 'open' : ''}`}>
          <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={() => setAberto(false)}>
            <Home size={18} /> Início
          </NavLink>
          <NavLink to="/cadastro" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={() => setAberto(false)}>
            <UserPlus size={18} /> Cadastro
          </NavLink>
          <NavLink to="/listagem" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={() => setAberto(false)}>
            <List size={18} /> Listagem
            {usuarios.length > 0 && (
              <span className="badge">{usuarios.length}</span>
            )}
          </NavLink>
          <NavLink to="/login" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={() => setAberto(false)}>
            <LogIn size={18} /> Login
          </NavLink>
          <NavLink to="/sobre" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={() => setAberto(false)}>
            <Info size={18} /> Sobre
          </NavLink>
        </nav>
      </div>
    </header>
  );
}