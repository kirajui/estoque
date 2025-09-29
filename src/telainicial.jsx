import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function TelaInicial() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const usuario = state?.usuario || 'Usuário';

  const botoes = [
    { rota: '/fornecedores', label: 'Fornecedores' },
    { rota: '/categoria', label: 'Categorias' },
    { rota: '/estoque', label: 'Estoque Atual' },
    { rota: '/clientes', label: 'Lista de Cliente' },
  ];

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>Bem-vindo(a), {usuario}!</h1>
        <p style={styles.subtitle}>Escolha uma seção para continuar:</p>
        <div style={styles.buttonContainer}>
          {botoes.map((b) => (
            <button key={b.rota} onClick={() => navigate(b.rota)} style={styles.button}>
              {b.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}


const styles = {
  page: {
    backgroundColor: '#f4f4f4',
    minHeight: '100vh',
    paddingLeft: '200px', // espaço da sidebar
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  container: {
    backgroundColor: '#fff',
    padding: '3rem',
    borderRadius: '16px',
    boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
    textAlign: 'center',
    maxWidth: '500px',
    width: '100%',
  },
  title: {
    fontSize: '28px',
    color: '#6a0dad',
    marginBottom: '0.5rem',
  },
  subtitle: {
    fontSize: '18px',
    color: '#555',
    marginBottom: '2rem',
  },
  buttonContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
  },
  button: {
    padding: '14px 22px',
    fontSize: '16px',
    color: '#fff',
    backgroundColor: '#6a0dad', // roxo padrão
    border: 'none',
    borderRadius: '8px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  },
};
