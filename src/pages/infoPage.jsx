import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function InfoPage() {
  const { title } = useParams();
  const navigate = useNavigate();

  return (
    <motion.section 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="page"
      style={{ textAlign: 'center', paddingTop: '100px', minHeight: '60vh' }}
    >
      <h1 className="page-titulo" style={{ textTransform: 'capitalize' }}>
        {title?.replace('-', ' ')}
      </h1>
      <p className="page-sub" style={{ fontSize: '1.2rem', margin: '20px 0' }}>
        Esta funcionalidade está em desenvolvimento.
      </p>
      <button className="btn btn-primary" onClick={() => navigate(-1)}>
        <ArrowLeft size={18} /> Voltar
      </button>
    </motion.section>
  );
}