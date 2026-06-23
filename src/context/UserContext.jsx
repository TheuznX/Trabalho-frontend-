import { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export function UserProvider({ children }) {
  
  const [isLogged, setIsLogged] = useState(false);

  
  const [usuarios, setUsuarios] = useState(() => {
    const usuariosSalvos = localStorage.getItem('@userhub:usuarios');
    if (usuariosSalvos) {
      return JSON.parse(usuariosSalvos);
    }
    return [];
  });

  
  useEffect(() => {
    localStorage.setItem('@userhub:usuarios', JSON.stringify(usuarios));
  }, [usuarios]);

  const adicionarUsuario = (usuario) => {
    const novoUsuario = {
      ...usuario,
      id: `local-${Date.now()}`,
      source: 'local',
      criadoEm: new Date().toLocaleDateString('pt-BR'),
    };
    setUsuarios((prev) => [...prev, novoUsuario]);
  };

  const removerUsuario = (id) => {
    setUsuarios((prev) => prev.filter((u) => u.id !== id));
  };

  const editarUsuario = (id, dadosAtualizados) => {
    setUsuarios((prev) =>
      prev.map((u) => (u.id === id ? { ...u, ...dadosAtualizados } : u))
    );
  };

  return (
    <UserContext.Provider 
      value={{ 
        usuarios, 
        adicionarUsuario, 
        removerUsuario, 
        editarUsuario, 
        isLogged, 
        setIsLogged 
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUsers() {
  return useContext(UserContext);
}