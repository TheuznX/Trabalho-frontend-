import { Link } from 'react-router-dom';
import '../styles/notfound.css';

export default function NotFound() {
  return (
    <section className="page notfound-section">
      <div className="notfound-content">
        <h1 className="error-code">404</h1>
        <h2>Página não encontrada</h2>
        <p>A rota que você tentou acessar não existe no UserHub.</p>
        <Link to="/" className="btn-moderno btn-primario mt-3">Voltar ao Início</Link>
      </div>
    </section>
  );
}