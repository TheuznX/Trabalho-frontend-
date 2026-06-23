import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useUsers } from '../context/UserContext';
import UserCard from '../components/UserCard';
import { RefreshCw, UserPlus, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import '../styles/listagem.css';

export default function Listagem() {
  const { usuarios, removerUsuario } = useUsers();
  const [usuariosApi, setUsuariosApi] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [busca, setBusca] = useState('');
  const [filtro, setFiltro] = useState('todos');

  const carregarUsuariosApi = () => {
    setCarregando(true);
    fetch('https://jsonplaceholder.typicode.com/users?_limit=6')
      .then((r) => r.json())
      .then((data) =>
        setUsuariosApi(data.map((u) => ({
          id: `api-${u.id}`,
          name: u.name,
          email: u.email,
          phone: u.phone,
          role: u.company?.name || 'Externo',
          source: 'api',
        })))
      )
      .finally(() => setCarregando(false));
  };

  useEffect(() => {
    carregarUsuariosApi();
  }, []);

  const filtrarBusca = (lista) =>
    lista.filter(
      (u) =>
        u.name.toLowerCase().includes(busca.toLowerCase()) ||
        u.email.toLowerCase().includes(busca.toLowerCase())
    );

  const locaisFiltrados = filtrarBusca(usuarios);
  const apiFiltrados = filtrarBusca(usuariosApi);
  const total = usuarios.length + usuariosApi.length;

  return (
    <motion.section 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      transition={{ duration: 0.5 }}
      className="page listagem-section"
    >
      <header className="listagem-header">
        <div className="header-textos">
          <h1 className="page-titulo">Listagem de Usuários</h1>
          <p className="page-sub">Gerencie os cadastros locais e sincronize com a base externa.</p>
        </div>
        <div className="header-acoes">
          <button 
            className="btn-moderno btn-secundario btn-refresh" 
            onClick={carregarUsuariosApi}
            disabled={carregando}
          >
            <RefreshCw size={18} className={carregando ? 'girando' : ''} />
            Sincronizar API
          </button>
          <Link to="/cadastro" className="btn-moderno btn-primario"><UserPlus size={18} /> Novo Usuário</Link>
        </div>
      </header>

      <div className="filtros-modernos">
        <div className="busca-container">
          <Search size={18} className="busca-icon" />
          <input
            type="text"
            className="busca-input-moderno"
            placeholder="Buscar por nome ou e-mail..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>
        <div className="filtro-tabs-moderno">
          {[
            { key: 'todos', label: `Todos (${total})` },
            { key: 'local', label: `Locais (${usuarios.length})` },
            { key: 'api', label: `API (${usuariosApi.length})` },
          ].map(({ key, label }) => (
            <button
              key={key}
              className={`filtro-tab-moderno ${filtro === key ? 'ativo' : ''}`}
              onClick={() => setFiltro(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {(filtro === 'todos' || filtro === 'local') && (
        <div className="secao-lista">
          <h2 className="secao-titulo">
            <span className="dot local" /> Cadastrados nesta sessão
          </h2>
          {usuarios.length === 0 ? (
            <div className="estado-vazio-moderno">
              <div className="vazio-icon">👤</div>
              <h3>Nenhum usuário local</h3>
              <p>Os usuários que você cadastrar aparecerão aqui.</p>
              <Link to="/cadastro" className="btn-moderno btn-secundario mt-3">Fazer primeiro cadastro</Link>
            </div>
          ) : (
            <div className="cards-grid">
              {locaisFiltrados.map((u, i) => (
                <UserCard key={u.id} usuario={u} index={i} onRemover={removerUsuario} />
              ))}
            </div>
          )}
        </div>
      )}

      {(filtro === 'todos' || filtro === 'api') && (
        <div className="secao-lista">
          <h2 className="secao-titulo">
            <span className="dot api" /> Usuários da API REST
            <span className="api-badge">JSONPlaceholder</span>
          </h2>
          {carregando && (
            <div className="estado-carregando">
              <span className="loader-api"></span>
              <p>Buscando dados atualizados...</p>
            </div>
          )}
          {!carregando && (
            <div className="cards-grid">
              {apiFiltrados.map((u, i) => (
                <UserCard key={u.id} usuario={u} index={i + 10} />
              ))}
            </div>
          )}
        </div>
      )}

      {busca && locaisFiltrados.length === 0 && apiFiltrados.length === 0 && (
        <div className="estado-vazio-moderno">
          <div className="vazio-icon">🔍</div>
          <h3>Nenhum resultado</h3>
          <p>Não encontramos ninguém correspondente a "{busca}"</p>
          <button className="btn-moderno btn-secundario mt-3" onClick={() => setBusca('')}>Limpar busca</button>
        </div>
      )}
    </motion.section>
  );
}