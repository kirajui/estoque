import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function ListaRetiradas() {
  const [retiradas, setRetiradas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function buscarRetiradas() {
      try {
        setLoading(true);
        setErro('');
        const response = await axios.get('http://localhost:3000/prouto/retiradas');
        setRetiradas(response.data);
      } catch (error) {
        console.error('Erro ao buscar retiradas:', error);
        setErro('Erro ao carregar as retiradas.');
      } finally {
        setLoading(false);
      }
    }

    buscarRetiradas();
  }, []);

  if (loading) return <div>⏳ Carregando retiradas...</div>;
  if (erro) return <div style={{ color: 'red' }}>{erro}</div>;
  if (retiradas.length === 0) return <div>Nenhuma retirada encontrada.</div>;

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>📦 Lista de Retiradas</h2>
      <table style={styles.table}>
        <thead>
          <tr style={styles.headerRow}>
            <th style={styles.th}>ID</th>
            <th style={styles.th}>Produto</th>
            <th style={styles.th}>Fornecedor</th>
            <th style={styles.th}>Quantidade</th>
            <th style={styles.th}>Retirado Por</th>
            <th style={styles.th}>Data</th>
          </tr>
        </thead>
        <tbody>
          {retiradas.map(({ id, produto, fornecedor, quantidade, retiradoPor, dataSaida }, index) => (
            <tr
              key={id}
              style={{
                backgroundColor: index % 2 === 0 ? '#f9f9f9' : '#fff',
                borderBottom: '1px solid #ddd',
              }}
            >
              <td style={styles.td}>{id}</td>
              <td style={styles.td}>{produto?.nome || '-'}</td>
              <td style={styles.td}>{fornecedor?.nome || '-'}</td>
              <td style={{ ...styles.td, textAlign: 'center' }}>{quantidade}</td>
              <td style={styles.td}>{retiradoPor}</td>
              <td style={styles.td}>
                {new Date(dataSaida).toLocaleString('pt-BR', {
                  dateStyle: 'short',
                  timeStyle: 'short',
                })}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 900,
    margin: '2rem auto',
    padding: '1rem',
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
    backgroundColor: '#fff',
    borderRadius: '10px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  },
  title: {
    marginBottom: '1rem',
    textAlign: 'center',
    color: '#4B0082',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    borderRadius: '8px',
    overflow: 'hidden',
  },
  headerRow: {
    backgroundColor: '#6a0dad',
    color: '#fff',
  },
  th: {
    padding: '12px',
    textAlign: 'left',
    fontWeight: 'bold',
  },
  td: {
    padding: '12px',
  },
};
