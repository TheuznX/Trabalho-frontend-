import { Link } from 'react-router-dom';
import { useUsers } from '../context/UserContext';
import '../styles/inicio.css';

const CORES = ['#2563eb', '#9333ea', '#10b981'];

function getIniciais(nome) {
  return nome.split(' ').slice(0, 2).map((n) => n[0]).join('').toUpperCase();
}

const USUARIOS_BR = [
  {
    id: 1,
    name: 'Maria Clara Souza',
    email: 'mariaclara@techbrasil.com.br',
    phone: '(11) 98765-4321',
    website: 'www.techbrasil.com.br',
    company: { name: 'TechBrasil Soluções' },
  },
  {
    id: 2,
    name: 'Rafael Oliveira',
    email: 'rafael.oliveira@inovacorp.com.br',
    phone: '(21) 97654-3210',
    website: 'www.inovacorp.com.br',
    company: { name: 'InovaCorp Digital' },
  },
  {
    id: 3,
    name: 'Fernanda Costa',
    email: 'fernanda.costa@nexusdev.com.br',
    phone: '(31) 96543-2109',
    website: 'www.nexusdev.com.br',
    company: { name: 'Nexus Dev BR' },
  },
];

export default function Inicio() {
  const { usuarios } = useUsers();

  return (
    <div className="inicio-container">
      <section className="hero-moderno">
        <div className="hero-content-moderno">
          <span className="hero-eyebrow-moderno">Gerenciador de Usuários</span>
          <h1 className="hero-titulo-moderno">
            Cadastre, organize<br />e visualize dados
          </h1>
          <p className="hero-sub-moderno">
            Aplicação React com roteamento, formulários validados,
            estado compartilhado e integração com API REST.
          </p>
          <div className="hero-acoes-moderno">
            <Link to="/cadastro" className="btn-moderno btn-primario">Cadastrar usuário</Link>
            <Link to="/listagem" className="btn-moderno btn-secundario">Ver listagem</Link>
          </div>
        </div>

        <div className="hero-visual-moderno">
          <div className="stat-card-moderno">
            <span className="stat-num-moderno">{usuarios.length}</span>
            <span className="stat-label-moderno">Cadastros locais</span>
          </div>
          <div className="stat-card-moderno destaque">
            <span className="stat-num-moderno">3</span>
            <span className="stat-label-moderno">Páginas com rotas</span>
          </div>
          <div className="stat-card-moderno">
            <span className="stat-num-moderno">API</span>
            <span className="stat-label-moderno">REST integrada</span>
          </div>
        </div>
      </section>

      <section className="features-moderno">
        <h2 className="section-titulo-moderno">O que esta aplicação demonstra</h2>
        <div className="features-grid-moderno">
          {[
            { icon: '🗺️', titulo: 'Roteamento React', desc: 'Navegação entre Início, Cadastro e Listagem com React Router v6.' },
            { icon: '📝', titulo: 'Formulário Controlado', desc: 'Campos com validação em tempo real e tratamento de eventos.' },
            { icon: '🔗', titulo: 'Estado Compartilhado', desc: 'Context API compartilha dados entre todas as páginas.' },
            { icon: '🌐', titulo: 'API REST', desc: 'Integração com JSONPlaceholder para consumo de dados externos.' },
          ].map((f) => (
            <article key={f.titulo} className="feature-item-moderno">
              <span className="feature-icon-moderno">{f.icon}</span>
              <h3 className="feature-titulo-moderno">{f.titulo}</h3>
              <p className="feature-desc-moderno">{f.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="posts-section-moderno">
        <h2 className="section-titulo-moderno">
          Usuários da API <span className="api-tag-moderno">JSONPlaceholder</span>
        </h2>
        <div className="posts-grid-moderno">
          {USUARIOS_BR.map((u, i) => (
            <article key={u.id} className="preview-card-moderno">
              <div className="preview-avatar-moderno" style={{ background: CORES[i % CORES.length] }}>
                {getIniciais(u.name)}
              </div>
              <div className="preview-info-moderno">
                <h4 className="preview-nome-moderno">{u.name}</h4>
                <div className="preview-detalhes-moderno">
                  <p><span>✉️</span> {u.email}</p>
                  <p><span>📞</span> {u.phone}</p>
                  <p><span>🌐</span> {u.website}</p>
                  <p><span>🏢</span> {u.company.name}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}