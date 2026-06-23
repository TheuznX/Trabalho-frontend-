import '../styles/sobre.css';

export default function Sobre() {
  return (
    <section className="page sobre-section">
      <header className="sobre-hero">
        <h1>UserHub: O Sistema</h1>
        <p>Solução corporativa para gerenciamento de identidades, desenvolvida para demonstrar alta performance em React.</p>
        <div className="status-badge">
          <span className="dot"></span> Sistema v1.0 - Estável
        </div>
      </header>

      <div className="sobre-grid">
        {/* Card: Objetivos e Funcionalidades */}
        <article className="sobre-card wide">
          <h2>🎯 Funcionalidades Principais</h2>
          <div className="features-container">
            <div className="feature-item">
              <span className="icon">📝</span>
              <div>
                <h3>Gestão de Usuários (CRUD)</h3>
                <p>Cadastro completo com validação de dados em tempo real, permitindo a criação de registros locais com nome, e-mail, telefone, função e biografia.</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="icon">📋</span>
              <div>
                <h3>Listagem Unificada</h3>
                <p>Exibição inteligente de usuários, integrando dados persistentes (local) com dados externos consumidos via API REST (JSONPlaceholder).</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="icon">🛠️</span>
              <div>
                <h3>Edição e Remoção</h3>
                <p>Interface intuitiva para modificar ou remover usuários cadastrados, com feedback visual imediato e modal de confirmação.</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="icon">🔍</span>
              <div>
                <h3>Busca e Filtragem</h3>
                <p>Sistema de busca reativa que filtra usuários por nome ou e-mail instantaneamente, facilitando a administração de grandes volumes de dados.</p>
              </div>
            </div>
          </div>
        </article>

        {/* Card: Arquitetura */}
        <article className="sobre-card">
          <h2>🛠️ Arquitetura Técnica</h2>
          <ul className="tech-list">
            <li><strong>Frontend:</strong> React.js & Vite (Fast Dev)</li>
            <li><strong>Estilização:</strong> CSS3 Moderno (Dark Theme)</li>
            <li><strong>Roteamento:</strong> React Router v6</li>
            <li><strong>Estado:</strong> Context API para persistência</li>
            <li><strong>API:</strong> Integração com JSONPlaceholder</li>
          </ul>
        </article>

        {/* Card: Equipe */}
        <article className="sobre-card">
          <h2>👨‍💻 Equipe de Engenharia</h2>
          <div className="dev-perfis">
            <div className="dev-perfil">
              <div className="dev-avatar">MA</div>
              <div>
                <h3>Matheus Augusto</h3>
                <p>Lead Frontend Developer</p>
              </div>
            </div>
            <div className="dev-perfil">
              <div className="dev-avatar">MC</div>
              <div>
                <h3>Maria Clara</h3>
                <p>Frontend Developer</p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}