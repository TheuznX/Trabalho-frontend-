import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogIn, Mail, Lock } from 'lucide-react';
import { useUsers } from '../context/UserContext';
import '../styles/cadastro.css';

export default function Login() {
  const navigate = useNavigate();
  const { setIsLogged } = useUsers();
  const [campos, setCampos] = useState({ email: '', senha: '' });
  const [erros, setErros] = useState({});

  const validar = (data) => {
    const novosErros = {};
    if (!data.email.includes('@')) novosErros.email = 'E-mail inválido (use @)';
    if (data.senha.length < 6) novosErros.senha = 'Mínimo 6 caracteres';
    return novosErros;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const errosFinais = validar(campos);
    
    if (campos.email !== 'admin@userhub.com' || campos.senha !== '123456') {
        errosFinais.email = 'E-mail ou senha incorretos.';
    }

    if (Object.keys(errosFinais).length > 0) {
      setErros(errosFinais);
      return;
    }
    
    setIsLogged(true);
    navigate('/listagem');
  };

  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="page cadastro-section"
      style={{ maxWidth: '400px' }}
    >
      <header className="cadastro-header" style={{ textAlign: 'center' }}>
        <h1 className="page-titulo">Entrar</h1>
        <p className="page-sub">Acesse sua conta para continuar.</p>
      </header>

      <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '15px', borderRadius: '8px', marginBottom: '25px', border: '1px dashed var(--brand)', fontSize: '0.85rem' }}>
        <p style={{ color: 'var(--brand)', marginBottom: '5px' }}><strong>Acesso para teste:</strong></p>
        <p>Email: <code>admin@userhub.com</code></p>
        <p>Senha: <code>123456</code></p>
      </div>

      <form className="formulario-moderno" onSubmit={handleSubmit} noValidate>
        <div className="campo" style={{ marginBottom: '20px' }}>
          <label>E-mail</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '5px' }}>
            <Mail size={18} />
            <input 
              type="email" 
              value={campos.email} 
              onChange={(e) => setCampos({...campos, email: e.target.value})} 
            />
          </div>
          {erros.email && <span className="msg-erro-campo" style={{ display: 'block', marginTop: '8px', color: 'var(--danger)', fontSize: '0.8rem' }}>{erros.email}</span>}
        </div>

        <div className="campo" style={{ marginBottom: '20px' }}>
          <label>Senha</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '5px' }}>
            <Lock size={18} />
            <input 
              type="password" 
              value={campos.senha} 
              onChange={(e) => setCampos({...campos, senha: e.target.value})} 
            />
          </div>
          {erros.senha && <span className="msg-erro-campo" style={{ display: 'block', marginTop: '8px', color: 'var(--danger)', fontSize: '0.8rem' }}>{erros.senha}</span>}
        </div>

        <button type="submit" className="btn-moderno btn-primario" style={{ width: '100%', justifyContent: 'center', marginTop: '10px' }}>
          <LogIn size={18} /> Entrar
        </button>

        <p style={{ marginTop: '20px', textAlign: 'center', fontSize: '0.9rem' }}>
          Não tem conta? <Link to="/cadastro">Cadastre-se aqui</Link>
        </p>
      </form>
    </motion.section>
  );
}