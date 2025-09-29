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

        // Caso precise autenticação, descomente abaixo
        // const token = localStorage.getItem('token');
        // const response = await axios.get('http://localhost:3000/entradaesaida/retiradas', {
        //   headers: { Authorization: `Bearer ${token}` }
        // });

        const response = await axios.get('http://localhost:3000/entradaesaida/retiradas');
        console.log('Retiradas recebidas:', response.data);

        if (Array.isArray(response.data)) {
          setRetiradas(response.data);
        } else {
          setRetiradas([]);
          setErro('Formato de resposta inválido da API.');
        }
      } catch (error) {
        console.error('Erro ao buscar retiradas:', error);
        setErro(error.response?.data?.message || 'Erro ao carregar as retiradas.');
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
    <div style={{ maxWidth: 600, margin: '2rem auto', fontFamily: 'Arial, sans-serif' }}>
      <h2>Lista de Retiradas</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#6a0dad', color: '#fff' }}>
            <th style={thStyle}>ID</th>
            <th style={thStyle}>Produto ID</th>
            <th style={thStyle}>Quantidade</th>
            <th style={thStyle}>Retirado Por</th>
            <th style={thStyle}>Data</th>
          </tr>
        </thead>
        <tbody>
          {retiradas.map(({ id, produtoId, quantidade, retiradoPor, dataSaida }) => (
            <tr key={id} style={{ borderBottom: '1px solid #ccc' }}>
              <td style={tdStyle}>{id}</td>
              <td style={tdStyle}>{produtoId}</td>
              <td style={tdStyle}>{quantidade}</td>
              <td style={tdStyle}>{retiradoPor}</td>
              <td style={tdStyle}>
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

const thStyle = {
  padding: '10px',
  textAlign: 'left',
};

const tdStyle = {
  padding: '10px',
};
