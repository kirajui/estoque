import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function CadastroProduto() {
  const [formData, setFormData] = useState({
    nome: '',
    categoria: '',
    quantidade: '',
    unidadeMedida: '',
    precoVenda: '',
    localizacao: '',
  });

  const [categorias, setCategorias] = useState([]);
  const [mensagem, setMensagem] = useState('');
  const [mostrarModal, setMostrarModal] = useState(false); // controla a telinha
  const [editando, setEditando] = useState(false); // modo edição

  useEffect(() => {
    async function carregarCategorias() {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:3000/categoria/listar', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCategorias(res.data);
      } catch (error) {
        console.error('Erro ao carregar categorias:', error);
        setMensagem('Erro ao carregar categorias. Faça login novamente.');
      }
    }
    carregarCategorias();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setMensagem('');

    try {
      const token = localStorage.getItem('token');
      const categoriaSelecionada = categorias.find(c => c.id.toString() === formData.categoria);

      if (!categoriaSelecionada) {
        setMensagem('Categoria inválida.');
        return;
      }

      await axios.post(
        'http://localhost:3000/produto/cadastro',
        {
          ...formData,
          categoria: categoriaSelecionada.nome,
          quantidade: Number(formData.quantidade),
          precoVenda: Number(formData.precoVenda),
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMensagem('Produto cadastrado com sucesso!');
      setMostrarModal(false); // fecha telinha
      setEditando(false);
      setFormData({ nome: '', categoria: '', quantidade: '', unidadeMedida: '', precoVenda: '', localizacao: '' });
    } catch (error) {
      console.error(error);
      setMensagem(error.response?.data?.message || 'Erro ao cadastrar produto.');
    }
  }

  function abrirEdicao() {
    setEditando(true);
    setMostrarModal(true);
  }

  function cancelarEdicao() {
    setMostrarModal(false);
    setEditando(false);
    setMensagem('');
  }

  return (
    <div style={styles.page}>
      {/* Botão para abrir a telinha de edição */}
      {!mostrarModal && (
        <button
          onClick={abrirEdicao}
          style={{ ...styles.button, backgroundColor: '#4b0082', marginBottom: '1rem' }}
        >
          Editar Produto
        </button>
      )}

      {/* Telinha/modal */}
      {mostrarModal && (
        <div style={styles.modalOverlay}>
          <form onSubmit={handleSubmit} style={styles.modalForm}>
            <h2 style={styles.title}>{editando ? 'Editar Produto' : 'Detalhes do Produto'}</h2>

            <input
              type="text"
              placeholder="Nome do Produto"
              value={formData.nome}
              onChange={e => setFormData({ ...formData, nome: e.target.value })}
              required
              style={styles.input}
            />

            <select
              value={formData.categoria}
              onChange={e => setFormData({ ...formData, categoria: e.target.value })}
              required
              style={styles.input}
            >
              <option value="">Selecione a categoria</option>
              {categorias.map(c => (
                <option key={c.id} value={c.id.toString()}>
                  {c.nome}
                </option>
              ))}
            </select>

            <input
              type="number"
              placeholder="Quantidade"
              value={formData.quantidade}
              onChange={e => setFormData({ ...formData, quantidade: e.target.value })}
              required
              style={styles.input}
            />

            <input
              type="text"
              placeholder="Unidade de Medida"
              value={formData.unidadeMedida}
              onChange={e => setFormData({ ...formData, unidadeMedida: e.target.value })}
              required
              style={styles.input}
            />

            <input
              type="number"
              placeholder="Preço de Venda"
              value={formData.precoVenda}
              onChange={e => setFormData({ ...formData, precoVenda: e.target.value })}
              required
              style={styles.input}
            />

            <input
              type="text"
              placeholder="Localização"
              value={formData.localizacao}
              onChange={e => setFormData({ ...formData, localizacao: e.target.value })}
              required
              style={styles.input}
            />

            <button type="submit" style={styles.button}>Salvar</button>
            <button
              type="button"
              onClick={cancelarEdicao}
              style={{ ...styles.button, backgroundColor: '#999', marginTop: '0.5rem' }}
            >
              Cancelar
            </button>

            {mensagem && (
              <p style={{ marginTop: '1rem', color: mensagem.includes('sucesso') ? 'green' : 'red' }}>
                {mensagem}
              </p>
            )}
          </form>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: {
    backgroundColor: '#f4f4f4',
    minHeight: '100vh',
    paddingLeft: '200px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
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
  title: {
    color: '#4B0082',
    marginBottom: '1.5rem',
    textAlign: 'center',
  },
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.4)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  modalForm: {
    backgroundColor: '#fff',
    padding: '2rem',
    borderRadius: '10px',
    width: '100%',
    maxWidth: '500px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
  },
};
