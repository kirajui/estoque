import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function EntradaSaidaProduto() {
  const [produtos, setProdutos] = useState([]);
  const [produtoEntradaId, setProdutoEntradaId] = useState('');
  const [produtoSaidaId, setProdutoSaidaId] = useState('');
  const [quantidadeEntrada, setQuantidadeEntrada] = useState('');
  const [quantidadeSaida, setQuantidadeSaida] = useState('');
  const [retiradoPor, setRetiradoPor] = useState('');
  const [mensagemEntrada, setMensagemEntrada] = useState('');
  const [mensagemSaida, setMensagemSaida] = useState('');

  useEffect(() => {
    async function carregarProdutos() {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:3000/produtos', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setProdutos(res.data);
      } catch (error) {
        console.error('Erro ao buscar produtos:', error);
        setMensagemEntrada('Erro ao carregar produtos. Faça login novamente.');
      }
    }

    carregarProdutos();
  }, []);

  async function handleEntrada(e) {
    e.preventDefault();
    setMensagemEntrada('');

    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(
        'http://localhost:3000/produtos/entrada',
        {
          produtoId: produtoEntradaId,
          quantidade: Number(quantidadeEntrada),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMensagemEntrada(`Entrada registrada. Estoque atual: ${res.data.quantidade}`);
      setQuantidadeEntrada('');
      setProdutoEntradaId('');
    } catch (error) {
      console.error(error);
      setMensagemEntrada(error.response?.data?.error || 'Erro ao registrar entrada.');
    }
  }

  async function handleSaida(e) {
    e.preventDefault();
    setMensagemSaida('');

    if (!produtoSaidaId || !quantidadeSaida || !retiradoPor) {
      setMensagemSaida('Preencha todos os campos corretamente.');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(
        'http://localhost:3000/produtos/saida',
        {
          produtoId: produtoSaidaId,
          quantidade: Number(quantidadeSaida),
          retiradoPor,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMensagemSaida(res.data.message || 'Saída registrada com sucesso!');
      setQuantidadeSaida('');
      setRetiradoPor('');
      setProdutoSaidaId('');
    } catch (error) {
      console.error(error);
      setMensagemSaida(error.response?.data?.error || 'Erro ao registrar saída.');
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.wrapper}>
        {/* Entrada de Produto */}
        <form onSubmit={handleEntrada} style={styles.form}>
          <h2 style={styles.title}>Entrada de Produto</h2>

          <select
            value={produtoEntradaId}
            onChange={e => setProdutoEntradaId(e.target.value)}
            required
            style={styles.input}
          >
            <option value="">Selecione o produto</option>
            {produtos.map(p => (
              <option key={p.id} value={p.id}>{p.nome}</option>
            ))}
          </select>

          <input
            type="number"
            placeholder="Quantidade"
            value={quantidadeEntrada}
            onChange={e => setQuantidadeEntrada(e.target.value)}
            required
            style={styles.input}
          />

          <button type="submit" style={styles.button}>Registrar Entrada</button>

          {mensagemEntrada && (
            <p style={{ marginTop: '1rem', color: mensagemEntrada.startsWith('Erro') ? 'red' : 'green' }}>
              {mensagemEntrada}
            </p>
          )}
        </form>

        {/* Saída de Produto */}
        <form onSubmit={handleSaida} style={styles.form}>
          <h2 style={styles.title}>Saída de Produto</h2>

          <select
            value={produtoSaidaId}
            onChange={e => setProdutoSaidaId(e.target.value)}
            required
            style={styles.input}
          >
            <option value="">Selecione o produto</option>
            {produtos.map(p => (
              <option key={p.id} value={p.id}>{p.nome}</option>
            ))}
          </select>

          <input
            type="number"
            placeholder="Quantidade"
            value={quantidadeSaida}
            onChange={e => setQuantidadeSaida(e.target.value)}
            required
            style={styles.input}
          />

          <input
            type="text"
            placeholder="Retirado por"
            value={retiradoPor}
            onChange={e => setRetiradoPor(e.target.value)}
            required
            style={styles.input}
          />

          <button type="submit" style={styles.button}>Registrar Saída</button>

          {mensagemSaida && (
            <p style={{ marginTop: '1rem', color: mensagemSaida.startsWith('Erro') ? 'red' : 'green' }}>
              {mensagemSaida}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

// Estilos padronizados
const styles = {
  page: {
    backgroundColor: '#f4f4f4',
    minHeight: '100vh',
    paddingLeft: '200px', // espaço para sidebar
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  wrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
    padding: '2rem 0',
  },
  form: {
    backgroundColor: '#fff',
    padding: '2rem',
    borderRadius: '10px',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
    width: '100%',
    maxWidth: '500px',
    textAlign: 'center',
  },
  title: {
    color: '#4B0082',
    marginBottom: '1.5rem',
  },
  input: {
    width: '100%',
    padding: '0.7rem',
    marginBottom: '1rem',
    borderRadius: '6px',
    border: '1px solid #ccc',
    fontSize: '1rem',
  },
  button: {
    backgroundColor: '#6a0dad',
    color: '#fff',
    border: 'none',
    padding: '0.8rem',
    borderRadius: '6px',
    fontSize: '1rem',
    cursor: 'pointer',
    fontWeight: 'bold',
    width: '100%',
    boxShadow: '0 4px 10px rgba(106, 13, 173, 0.4)',
    transition: 'background-color 0.3s ease',
  },
};
