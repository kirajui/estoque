import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function FornecedoresList() {
  const [fornecedores, setFornecedores] = useState([]);
  const [erro, setErro] = useState('');
  const [busca, setBusca] = useState('');
  const [fornecedorEmEdicao, setFornecedorEmEdicao] = useState(null);
  const [formEdicao, setFormEdicao] = useState({
    nome: '',
    documento: '',
    telefone: '',
    email: '',
  });

  useEffect(() => {
    async function fetchFornecedores() {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:3000/fornecedor/listar', {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (response.data.success) {
          setFornecedores(response.data.data);
        } else {
          setErro('❌ Erro ao carregar fornecedores');
        }
      } catch (err) {
        setErro('❌ Erro ao carregar fornecedores');
        console.error(err);
      }
    }

    fetchFornecedores();
  }, []);

  const fornecedoresFiltrados = fornecedores.filter(f =>
    f.nome.toLowerCase().includes(busca.toLowerCase())
  );

  const excluirFornecedor = async (id, nome) => {
    if (window.confirm(`Deseja realmente excluir ${nome}?`)) {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.delete(`http://localhost:3000/fornecedor/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (response.data.success) {
          setFornecedores(prev => prev.filter(f => f.id !== id));
        } else {
          alert('❌ Erro ao excluir fornecedor');
        }
      } catch (err) {
        alert('❌ Erro ao excluir fornecedor');
        console.error(err);
      }
    }
  };

  const salvarEdicaoFornecedor = async (id) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.put(
        `http://localhost:3000/fornecedor/${id}`,
        { ...formEdicao },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.data.success) {
        setFornecedores(prev =>
          prev.map(f => (f.id === id ? { ...f, ...formEdicao } : f))
        );
        setFornecedorEmEdicao(null);
      } else {
        alert('❌ Erro ao salvar edição');
      }
    } catch (err) {
      alert('❌ Erro ao salvar edição');
      console.error(err);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.cardContainer}>
        <div style={styles.topoFixo}>
          <h2 style={styles.title}>📦 Lista de Fornecedores</h2>
          <input
            type="text"
            placeholder="🔍 Buscar fornecedor..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            style={styles.input}
          />
          {erro && <p style={styles.erro}>{erro}</p>}
        </div>

        <ul style={styles.lista}>
          {fornecedoresFiltrados.map((fornecedor) => (
            <li key={fornecedor.id} style={styles.card}>
              {fornecedorEmEdicao === fornecedor.id ? (
                <>
                  <input
                    value={formEdicao.nome}
                    onChange={e => setFormEdicao({ ...formEdicao, nome: e.target.value })}
                    placeholder="Nome"
                    style={styles.input}
                  />
                  <input
                    value={formEdicao.documento}
                    onChange={e => setFormEdicao({ ...formEdicao, documento: e.target.value })}
                    placeholder="Documento"
                    style={styles.input}
                  />
                  <input
                    value={formEdicao.telefone}
                    onChange={e => setFormEdicao({ ...formEdicao, telefone: e.target.value })}
                    placeholder="Telefone"
                    style={styles.input}
                  />
                  <input
                    value={formEdicao.email}
                    onChange={e => setFormEdicao({ ...formEdicao, email: e.target.value })}
                    placeholder="Email"
                    style={styles.input}
                  />

                  <div style={styles.botoesContainer}>
                    <button
                      style={styles.botaoSalvar}
                      onClick={() => salvarEdicaoFornecedor(fornecedor.id)}
                    >
                      💾 Salvar
                    </button>
                    <button
                      style={styles.botaoCancelar}
                      onClick={() => setFornecedorEmEdicao(null)}
                    >
                      ❌ Cancelar
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <h3 style={styles.nome}>{fornecedor.nome}</h3>
                  <p style={styles.info}><strong>📄 Documento:</strong> {fornecedor.documento}</p>
                  <p style={styles.info}><strong>📞 Telefone:</strong> {fornecedor.telefone}</p>
                  <p style={styles.info}><strong>✉️ Email:</strong> {fornecedor.email}</p>

                  <div style={styles.botoesContainer}>
                    <button
                      style={styles.botaoEditar}
                      onClick={() => {
                        setFornecedorEmEdicao(fornecedor.id);
                        setFormEdicao({ ...fornecedor });
                      }}
                    >
                      ✏️ Editar
                    </button>
                    <button
                      style={styles.botaoExcluir}
                      onClick={() => excluirFornecedor(fornecedor.id, fornecedor.nome)}
                    >
                      🗑️ Excluir
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: '2rem',
    paddingLeft: '200px',
    backgroundColor: '#f4f4f4',
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
  },
  cardContainer: {
    maxWidth: '1000px',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    height: '80vh',
  },
  topoFixo: {
    position: 'sticky',
    top: 0,
    backgroundColor: '#f4f4f4',
    zIndex: 10,
    paddingBottom: '1rem',
  },
  title: {
    fontSize: '28px',
    marginBottom: '1rem',
    color: '#4B0082',
    fontWeight: '700',
    textAlign: 'center',
    textShadow: '0 0 5px rgba(106, 13, 173, 0.3)',
  },
  input: {
    width: '100%',
    padding: '0.8rem',
    marginBottom: '1rem',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '1rem',
    outlineColor: '#6a0dad',
  },
  erro: {
    color: '#b00020',
    marginBottom: '1.5rem',
    fontWeight: '600',
    fontSize: '1.1rem',
    textAlign: 'center',
  },
  lista: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '1.6rem',
    overflowY: 'auto',
    flex: 1,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: '16px',
    boxShadow: '0 8px 20px rgba(106, 13, 173, 0.15)',
    padding: '1.8rem 2rem',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  },
  nome: {
    margin: 0,
    marginBottom: '1rem',
    fontSize: '20px',
    color: '#4b0073',
    fontWeight: '700',
    letterSpacing: '0.05em',
  },
  info: {
    margin: '0.4rem 0',
    fontSize: '15px',
    color: '#333',
    lineHeight: '1.4',
  },
  botoesContainer: {
    display: 'flex',
    gap: '0.8rem',
    marginTop: '1rem',
  },
  botaoExcluir: {
    background: '#d8b7ff',
    border: 'none',
    borderRadius: '8px',
    padding: '0.5rem 1rem',
    color: '#4B0082',
    fontWeight: '600',
    cursor: 'pointer',
    fontSize: '16px',
    transition: 'transform 0.2s ease, background 0.2s ease',
  },
  botaoEditar: {
    background: '#c080ff',
    border: 'none',
    borderRadius: '8px',
    padding: '0.5rem 1rem',
    color: '#fff',
    fontWeight: '600',
    cursor: 'pointer',
    fontSize: '16px',
    transition: 'transform 0.2s ease, background 0.2s ease',
  },
  botaoSalvar: {
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    padding: '0.5rem 1rem',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '16px',
  },
  botaoCancelar: {
    backgroundColor: '#6c757d',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    padding: '0.5rem 1rem',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '16px',
  },
};