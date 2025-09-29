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
      await axios.post(
        'http://localhost:3000/produto/cadastro',
        {
          nome: formData.nome,
          categoria: formData.categoria, // ✅ agora é string
          quantidade: Number(formData.quantidade),
          unidadeMedida: formData.unidadeMedida,
          precoVenda: Number(formData.precoVenda),
          localizacao: formData.localizacao,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setMensagem('Produto cadastrado com sucesso!');
      setFormData({
        nome: '',
        categoria: '',
        quantidade: '',
        unidadeMedida: '',
        precoVenda: '',
        localizacao: '',
      });
    } catch (error) {
      console.error(error);
      setMensagem(
        error.response?.data?.message ||
        error.response?.data?.error ||
        'Erro ao cadastrar produto.'
      );
    }
  }

  return (
    <div style={styles.page}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h2 style={styles.title}>Cadastro de Produto</h2>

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
            <option key={c.id} value={c.nome}> {/* envia o nome da categoria */}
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
          placeholder="Unidade de Medida (ex: L, kg, un)"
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
          placeholder="Localização (ex: Prateleira 3)"
          value={formData.localizacao}
          onChange={e => setFormData({ ...formData, localizacao: e.target.value })}
          required
          style={styles.input}
        />

        <button type="submit" style={styles.button}>Cadastrar Produto</button>

        {mensagem && (
          <p style={{ marginTop: '1rem', color: mensagem.includes('sucesso') ? 'green' : 'red' }}>
            {mensagem}
          </p>
        )}
      </form>
    </div>
  );
}

const styles = {
  page: {
    backgroundColor: '#f4f4f4',
    minHeight: '100vh',
    paddingLeft: '200px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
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
