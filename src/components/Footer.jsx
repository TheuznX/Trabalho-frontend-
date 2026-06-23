import { Link } from 'react-router-dom';
import '../styles/footer.css';

export default function Footer() {
  return (
    <footer className="footer-corporativo">
      <div className="footer-container">
        <div className="footer-coluna">
          <div className="footer-logo">
            <span className="logo-mark">U</span>
            <span className="logo-texto">UserHub</span>
          </div>
          <p className="footer-desc">
            Sistema de gerenciamento de identidades e controle de acessos integrado via API REST.
          </p>
        </div>
        
        <div className="footer-coluna">
          <h4>Recursos</h4>
          <Link to="/info/documentacao-da-api">Documentação da API</Link>
          <Link to="/info/status-do-sistema">Status do Sistema</Link>
          <Link to="/info/exportar-dados">Exportar Dados</Link>
        </div>

        <div className="footer-coluna">
          <h4>Suporte</h4>
          <Link to="/info/central-de-ajuda">Central de Ajuda</Link>
          <Link to="/info/termos-de-seguranca">Termos de Segurança</Link>
          <Link to="/info/politica-de-privacidade">Política de Privacidade</Link>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2026 UserHub Inc. Todos os direitos reservados.</p>
        <div className="footer-versao">Versão do Sistema: 1.0.4-stable</div>
      </div>
    </footer>
  );
}