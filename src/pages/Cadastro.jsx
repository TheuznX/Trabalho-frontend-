import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUsers } from '../context/UserContext';
import { Save, Eraser } from 'lucide-react';
import { motion } from 'framer-motion';
import '../styles/cadastro.css';

const FUNCOES = ['Desenvolvedor', 'Designer', 'Gerente', 'Analista', 'QA', 'DevOps', 'Outro'];
const vazio = { nome: '', email: '', telefone: '', funcao: '', bio: '' };

function validar(campos) {
  const erros = {};
  if (!campos.nome.trim()) erros.nome = 'Nome é obrigatório.';
  else if (campos.nome.trim().length < 3) erros.nome = 'Mínimo 3 caracteres.';
  if (!campos.email.trim()) erros.email = 'E-mail é obrigatório.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(campos.email)) erros.email = 'E-mail inválido.';
  if (campos.telefone && !/^\(?\d{2}\)?[\s-]?\d{4,5}-?\d{4}$/.test(campos.telefone.replace(/\s/g, '')))
    erros.telefone = 'Formato inválido. Ex: (11) 98765-4321';
  if (!campos.funcao) erros.funcao = 'Selecione uma função.';
  if (campos.bio.length > 200) erros.bio = 'Máximo 200 caracteres.';
  return erros;
}

function Campo({ name, label, obrigatorio, erros, tocados, children }) {
  return (
    <div className={`campo ${erros[name] && tocados[name] ? 'erro' : ''} ${!erros[name] && tocados[name] ? 'ok' : ''}`}>
      <label htmlFor={name}>
        {label} {obrigatorio && <span className="obrigatorio">*</span>}
      </label>
      {children}
      {erros[name] && tocados[name] && <span className="msg-erro-campo">{erros[name]}</span>}
    </div>
  );
}

export default function Cadastro() {
  const { adicionarUsuario } = useUsers();
  const navigate = useNavigate();
  const [campos, setCampos] = useState(vazio);
  const [erros, setErros] = useState({});
  const [tocados, setTocados] = useState({});
  const [enviando, setEnviando] = useState(false);
  const [toast, setToast] = useState({ visivel: false, tipo: '', mensagem: '' });

  const mostrarToast = (tipo, mensagem) => {
    setToast({ visivel: true, tipo, mensagem });
    setTimeout(() => setToast({ visivel: false, tipo: '', mensagem: '' }), 3000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCampos((prev) => ({ ...prev, [name]: value }));
    if (tocados[name]) {
      const novosErros = validar({ ...campos, [name]: value });
      setErros((prev) => ({ ...prev, [name]: novosErros[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTocados((prev) => ({ ...prev, [name]: true }));
    const novosErros = validar(campos);
    setErros((prev) => ({ ...prev, [name]: novosErros[name] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const todosTocados = Object.keys(vazio).reduce((acc, k) => ({ ...acc, [k]: true }), {});
    setTocados(todosTocados);
    const errosFinais = validar(campos);
    setErros(errosFinais);
    if (Object.keys(errosFinais).length > 0) return;
    setEnviando(true);
    try {
      await fetch('https://jsonplaceholder.typicode.com/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(campos),
      });
      adicionarUsuario({ name: campos.nome, email: campos.email, phone: campos.telefone, role: campos.funcao, bio: campos.bio });
      mostrarToast('sucesso', 'Usuário cadastrado com sucesso! Redirecionando...');
      setCampos(vazio);
      setTocados({});
      setErros({});
      setTimeout(() => { navigate('/listagem'); }, 2000);
    } catch {
      mostrarToast('erro', 'Erro ao comunicar com a API. Tente novamente.');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.5 }}
      className="page cadastro-section"
    >
      {toast.visivel && (
        <div className={`toast-moderno ${toast.tipo}`}>
          <div className="toast-icon">{toast.tipo === 'sucesso' ? '✓' : '⚠'}</div>
          <span>{toast.mensagem}</span>
        </div>
      )}
      <header className="cadastro-header">
        <h1 className="page-titulo">Cadastrar Usuário</h1>
        <p className="page-sub">Preencha as informações abaixo para adicionar um novo membro.</p>
      </header>
      <form className="formulario-moderno" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <Campo name="nome" label="Nome completo" obrigatorio erros={erros} tocados={tocados}>
            <input id="nome" name="nome" type="text" placeholder="Ex: Maria Clara" value={campos.nome} onChange={handleChange} onBlur={handleBlur} />
          </Campo>
          <Campo name="email" label="E-mail" obrigatorio erros={erros} tocados={tocados}>
            <input id="email" name="email" type="email" placeholder="Ex: maria@email.com" value={campos.email} onChange={handleChange} onBlur={handleBlur} />
          </Campo>
          <Campo name="telefone" label="Telefone" erros={erros} tocados={tocados}>
            <input id="telefone" name="telefone" type="tel" placeholder="(11) 98765-4321" value={campos.telefone} onChange={handleChange} onBlur={handleBlur} />
          </Campo>
          <Campo name="funcao" label="Função" obrigatorio erros={erros} tocados={tocados}>
            <select id="funcao" name="funcao" value={campos.funcao} onChange={handleChange} onBlur={handleBlur}>
              <option value="">Selecione uma função...</option>
              {FUNCOES.map((f) => <option key={f} value={f}>{f}</option>)}
            </select>
          </Campo>
        </div>
        <Campo name="bio" label={`Biografia (${campos.bio.length}/200)`} erros={erros} tocados={tocados}>
          <textarea id="bio" name="bio" placeholder="Escreva um breve resumo sobre o usuário..." rows={4} value={campos.bio} onChange={handleChange} onBlur={handleBlur} />
        </Campo>
        <div className="form-acoes">
          <button type="button" className="btn-moderno btn-secundario" onClick={() => { setCampos(vazio); setErros({}); setTocados({}); }}>
            <Eraser size={18} /> Limpar
          </button>
          <button type="submit" className="btn-moderno btn-primario" disabled={enviando}>
            {enviando ? <span className="loader"></span> : <><Save size={18} /> Criar Cadastro</>}
          </button>
        </div>
      </form>
    </motion.section>
  );
}