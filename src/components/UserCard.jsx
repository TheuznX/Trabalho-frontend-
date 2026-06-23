import { useState } from 'react';
import { useUsers } from '../context/UserContext';
import { motion } from 'framer-motion';
import '../styles/usercard.css';

const CORES = ['#2563eb', '#9333ea', '#10b981', '#f59e0b', '#ef4444', '#0ea5e9'];

function getIniciais(nome) {
  if (!nome) return '??';
  return nome.split(' ').slice(0, 2).map((n) => n[0]).join('').toUpperCase();
}

export default function UserCard({ usuario, index, onRemover }) {
  const [modalAberto, setModalAberto] = useState(false);
  const { editarUsuario } = useUsers();
  const cor = CORES[index % CORES.length];

  const handleSalvarEdicao = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    const dadosAtualizados = {
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      role: formData.get('role')
    };

    editarUsuario(usuario.id, dadosAtualizados);
    setModalAberto(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <article className="user-card-moderno">
        <div className="card-avatar-moderno" style={{ background: cor }}>
          {getIniciais(usuario.name)}
        </div>
        
        <div className="card-info-moderno">
          <h3 className="card-nome-moderno">{usuario.name}</h3>
          <p className="card-email-moderno">{usuario.email}</p>
          
          <div className="card-detalhes-moderno">
            {usuario.phone && (
              <span className="detalhe-item">
                <span className="detalhe-icone">📞</span> {usuario.phone.split(' x')[0]}
              </span>
            )}
            {usuario.role && (
              <span className="detalhe-item">
                <span className="detalhe-icone">💼</span> {usuario.role}
              </span>
            )}
          </div>

          <div className="card-footer-moderno">
            {usuario.source === 'local' ? (
              <span className="card-badge-moderno local">Local</span>
            ) : (
              <span className="card-badge-moderno api">API REST</span>
            )}
            
            <div className="card-acoes-botoes">
              {usuario.source === 'local' && (
                <button className="btn-acao-pequeno editar" onClick={() => setModalAberto(true)}>
                  ✏️ Editar
                </button>
              )}
              {onRemover && (
                <button className="btn-acao-pequeno remover" onClick={() => onRemover(usuario.id)}>
                  🗑️ Remover
                </button>
              )}
            </div>
          </div>
        </div>
      </article>

      {modalAberto && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>✏️ Editar usuário</h2>
              <button className="modal-fechar" onClick={() => setModalAberto(false)}>✕</button>
            </div>
            
            <form onSubmit={handleSalvarEdicao}>
              <div className="modal-body">
                <div className="campo-modal">
                  <label>Nome completo</label>
                  <input name="name" type="text" defaultValue={usuario.name} className="input-modal" required />
                </div>
                <div className="campo-modal">
                  <label>E-mail</label>
                  <input name="email" type="email" defaultValue={usuario.email} className="input-modal" required />
                </div>
                <div className="campo-modal-linha">
                  <div className="campo-modal">
                    <label>Telefone</label>
                    <input name="phone" type="text" defaultValue={usuario.phone} className="input-modal" />
                  </div>
                  <div className="campo-modal">
                    <label>Função</label>
                    <input name="role" type="text" defaultValue={usuario.role} className="input-modal" />
                  </div>
                </div>
              </div>
              
              <div className="modal-footer">
                <button type="button" className="btn-moderno btn-secundario" onClick={() => setModalAberto(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn-moderno btn-primario">
                  Salvar alterações
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </motion.div>
  );
}