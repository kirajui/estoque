import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function EstoqueList() {
  const [produtos, setProdutos] = useState([]);
  const [erro, setErro] = useState('');
  const [busca, setBusca] = useState('');
  const [loadingDelete, setLoadingDelete] = useState(false);
  const [produtoEmEdicao, setProdutoEmEdicao] = useState(null);
  const [novoNome, setNovoNome] = useState('');
  const [novaCategoria, setNovaCategoria] = useState('');
  const [novaQuantidade, setNovaQuantidade] = useState('');
  const [novaUnidadeMedida, setNovaUnidadeMedida] = useState('');
  const [novoPrecoVenda, setNovoPrecoVenda] = useState('');
  const [novaLocalizacao, setNovaLocalizacao] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    async function fetchProdutos() {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:3000/produto/listar', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProdutos(response.data);
      } catch (err) {
        setErro('Erro ao carregar produtos');
        console.error(err);
      }
    }
    fetchProdutos();
  }, []);

  const produtosFiltrados = produtos.filter((p) =>
    p.nome.toLowerCase().includes(busca.toLowerCase()) ||
    p.id.toString().includes(busca)
  );

  async function apagarProduto(id) {
    if (!window.confirm('Tem certeza que deseja apagar este produto?')) return;

    setLoadingDelete(true);
    setErro('');
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:3000/produto/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProdutos((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      setErro('Erro ao apagar produto');
      console.error(err);
    } finally {
      setLoadingDelete(false);
    }
  }

  async function salvarEdicaoProduto(id) {
    try {
      const token = localStorage.getItem('token');
      await axios.put(
        `http://localhost:3000/produto/${id}`,
        {
          nome: novoNome,
          categoria: novaCategoria,
          quantidade: Number(novaQuantidade),
          unidadeMedida: novaUnidadeMedida,
          precoVenda: Number(novoPrecoVenda),
          localizacao: novaLocalizacao,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setProdutos((prev) =>
        prev.map((p) =>
          p.id === id
            ? {
                ...p,
                nome: novoNome,
                categoria: novaCategoria,
                quantidade: Number(novaQuantidade),
                unidadeMedida: novaUnidadeMedida,
                precoVenda: Number(novoPrecoVenda),
                localizacao: novaLocalizacao,
              }
            : p
        )
      );

      setProdutoEmEdicao(null);
      setNovoNome('');
      setNovaCategoria('');
      setNovaQuantidade('');
      setNovaUnidadeMedida('');
      setNovoPrecoVenda('');
      setNovaLocalizacao('');
    } catch (err) {
      setErro('Erro ao editar produto');
      console.error(err);
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Cabeçalho fixo */}
        <div style={styles.header}>
          <button onClick={() => navigate(-1)} style={styles.botaoVoltar}>⬳</button>
          <h2 style={styles.title}>📦 Lista de Produtos</h2>
          <input
            type="text"
            placeholder="🔍 Buscar por nome ou ID..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            style={styles.input}
          />
        </div>

        {erro && <p style={styles.mensagem}>{erro}</p>}

        {/* Lista rolável */}
        <ul style={styles.listaScroll}>
          {produtosFiltrados.map((produto) => (
            <li key={produto.id} style={styles.card}>
              {produtoEmEdicao === produto.id ? (
                <>
                  <input
                    value={novoNome}
                    onChange={(e) => setNovoNome(e.target.value)}
                    placeholder="Novo nome"
                    style={styles.input}
                  />
                  <input
                    value={novaCategoria}
                    onChange={(e) => setNovaCategoria(e.target.value)}
                    placeholder="Nova categoria"
                    style={styles.input}
                  />
                  <input
                    type="number"
                    value={novaQuantidade}
                    onChange={(e) => setNovaQuantidade(e.target.value)}
                    placeholder="Nova quantidade"
                    style={styles.input}
                  />
                  <input
                    value={novaUnidadeMedida}
                    onChange={(e) => setNovaUnidadeMedida(e.target.value)}
                    placeholder="Nova unidade de medida"
                    style={styles.input}
                  />
                  <input
                    type="number"
                    step="0.01"
                    value={novoPrecoVenda}
                    onChange={(e) => setNovoPrecoVenda(e.target.value)}
                    placeholder="Novo preço de venda"
                    style={styles.input}
                  />
                  <input
                    value={novaLocalizacao}
                    onChange={(e) => setNovaLocalizacao(e.target.value)}
                    placeholder="Nova localização"
                    style={styles.input}
                  />
                  <button onClick={() => salvarEdicaoProduto(produto.id)} style={styles.botaoSalvar}>
                    Salvar
                  </button>
                  <button onClick={() => setProdutoEmEdicao(null)} style={styles.botaoCancelar}>
                    Cancelar
                  </button>
                </>
              ) : (
                <>
                  <h3 style={{ color: '#4B0082', marginBottom: '0.5rem' }}>{produto.nome}</h3>
                  <p><strong>ID:</strong> {produto.id}</p>
                  <p><strong>Categoria:</strong> {produto.categoria}</p>
                  <p><strong>Quantidade:</strong> {produto.quantidade}</p>
                  <p><strong>Unidade:</strong> {produto.unidadeMedida}</p>
                  <p><strong>Preço:</strong> R$ {produto.precoVenda.toFixed(2)}</p>
                  <p><strong>Localização:</strong> {produto.localizacao}</p>
                  <p><strong>Criado em:</strong> {new Date(produto.criadoEm).toLocaleString()}</p>

                  <button
                    style={styles.botaoEditar}
                    onClick={() => {
                      setProdutoEmEdicao(produto.id);
                      setNovoNome(produto.nome);
                      setNovaCategoria(produto.categoria);
                      setNovaQuantidade(produto.quantidade);
                      setNovaUnidadeMedida(produto.unidadeMedida);
                      setNovoPrecoVenda(produto.precoVenda);
                      setNovaLocalizacao(produto.localizacao);
                    }}
                  >
                    Editar
                  </button>

                  <button
                    style={styles.botaoApagar}
                    onClick={() => apagarProduto(produto.id)}
                    disabled={loadingDelete}
                  >
                    {loadingDelete ? 'Apagando...' : 'Apagar'}
                  </button>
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
  page: {
    maxWidth: '600px',
    margin: '2rem auto',
    padding: '1rem',
    fontFamily: 'Arial, sans-serif',
  },
  container: { width: '100%' },
  header: {
    position: 'sticky',
    top: 0,
    backgroundColor: '#fff',
    zIndex: 10,
    paddingBottom: '1rem',
  },
  botaoVoltar: {
    background: '#7b479eff',
    border: '2px solid #6a0dad',
    borderRadius: '10px',
    padding: '8px 16px',
    cursor: 'pointer',
    fontSize: '15px',
    fontWeight: 'bold',
    color: '#f9f9f9',
    marginBottom: '0.5rem',
  },
  title: {
    color: '#4B0082',
    marginBottom: '0.5rem',
    textAlign: 'center',
  },
  input: {
    width: '100%',
    padding: '0.7rem',
    marginBottom: '1rem',
    borderRadius: '6px',
    border: '1px solid #ccc',
    fontSize: '1rem',
    outlineColor: '#6a0dad',
  },
listaScroll: {
  maxHeight: '500px',
  overflowY: 'auto',
  padding: 0,
  listStyle: 'none',
  backgroundColor: 'transparent', // deixa transparente
},

card: {
  border: '1px solid #e0e0e0',
  borderRadius: '10px',
  padding: '1rem',
  marginBottom: '1rem',
  // backgroundColor: '#f9f9f9',  <-- removido
  boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
},
  mensagem: {
    marginTop: '1rem',
    fontSize: '1rem',
    color: 'red',
    textAlign: 'center',
  },
  botaoApagar: {
    marginTop: '1rem',
    backgroundColor: '#dc3545',
    border: 'none',
    borderRadius: '6px',
    padding: '8px 12px',
    color: 'white',
    cursor: 'pointer',
    fontWeight: 'bold',
    marginRight: '0.5rem',
  },
  botaoEditar: {
    marginTop: '1rem',
    backgroundColor: '#007bff',
    border: 'none',
    borderRadius: '6px',
    padding: '8px 12px',
    color: 'white',
    cursor: 'pointer',
    fontWeight: 'bold',
    marginRight: '0.5rem',
  },
  botaoSalvar: {
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    padding: '8px 12px',
    cursor: 'pointer',
    fontWeight: 'bold',
    marginRight: '0.5rem',
  },
  botaoCancelar: {
    backgroundColor: '#6c757d',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    padding: '8px 12px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
};
