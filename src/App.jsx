import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { UserProvider, useUsers } from './context/UserContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Inicio from './pages/Inicio';
import Cadastro from './pages/Cadastro';
import Listagem from './pages/Listagem';
import Sobre from './pages/Sobre';
import Login from './pages/Login';
import InfoPage from './pages/InfoPage';
import NotFound from './pages/NotFound';
import ProtectedRoute from './components/ProtectedRoute'; // Importando o segurança
import './index.css';

// Componente separado para gerenciar as rotas dentro do Provider
function AppRoutes() {
  const { isLogged } = useUsers(); 

  return (
    <>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro" element={<Cadastro />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/info/:title" element={<InfoPage />} />
          
          {/* Rotas Protegidas */}
          <Route path="/listagem" element={
            <ProtectedRoute isLogged={isLogged}>
              <Listagem />
            </ProtectedRoute>
          } />
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </UserProvider>
  );
}