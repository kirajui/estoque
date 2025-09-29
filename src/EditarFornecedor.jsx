import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function EditarFornecedor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [fornecedor, setFornecedor] = useState({ nome: '', documento: '', telefone: '', email: '' });
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');

  useEffect(() => {
    async function fetchFornecedor() {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`http://localhost:3000/fornecedor/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (response.data.success) {
          setFornecedor(response.data.data);
        } else {
          setErro('❌ Fornecedor não encontrado');
        }
      } catch (err) {
        console.error(err);
        setErro('❌ Erro ao carregar fornecedor');
      }
    }
    fetchFornecedor();
  }, [id]);

  const handleChange = (e) => {
    setFornecedor(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setErro('');
    setSucesso('');
  };

  const handleSalvar = async () => {
    if (!fornecedor.nome || !fornecedor.documento || !fornecedor.telefone || !fornecedor.email) {
      setErro('❌ Todos os campos são obrigatórios!');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await axios.put(`http://localhost:3000/fornecedor/${id}`, fornecedor, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data.success) {
        setSucesso('✅ Fornecedor atualizado com sucesso!');
        setErro('');
        setTimeout(() => navigate('/fornecedor/lista'), 1200);
      } else {
        setErro('❌ Erro ao atualizar fornecedor');
      }
    } catch (err) {
      console.error(err);
      setErro('❌ Erro ao atualizar fornecedor');
    }
  };

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>✏️ Editar Fornecedor</h2>
      {erro && <p style={erroStyle}>{erro}</p>}
      {sucesso && <p style={sucessoStyle}>{sucesso}</p>}

      <label>Nome:</label>
      <input name="nome" value={fornecedor.nome} onChange={handleChange} style={inputStyle} />

      <label>Documento:</label>
      <input name="documento" value={fornecedor.documento} onChange={handleChange} style={inputStyle} />

      <label>Telefone:</label>
      <input name="telefone" value={fornecedor.telefone} onChange={handleChange} style={inputStyle} />

      <label>Email:</label>
      <input name="email" value={fornecedor.email} onChange={handleChange} style={inputStyle} />

      <div style={{ display: 'flex', marginTop: '1rem', justifyContent: 'center' }}>
        <button 
          onClick={handleSalvar} 
          style={editarBotaoStyle}
          onMouseEnter={e => e.currentTarget.style.background = '#a64dff'}
          onMouseLeave={e => e.currentTarget.style.background = '#c080ff'}
        >
          ✏️ Salvar
        </button>

        <button 
          onClick={() => navigate('/fornecedor/lista')} 
          style={{ ...botaoStyle, background: '#d8b7ff', color: '#4B0082', marginLeft: '0.5rem' }}
          onMouseEnter={e => e.currentTarget.style.background = '#cbb3ff'}
          onMouseLeave={e => e.currentTarget.style.background = '#d8b7ff'}
        >
          ⬳ Voltar
        </button>
      </div>
    </div>
  );
}

const containerStyle = {
  padding: '2rem',
  maxWidth: '500px',
  margin: '0 auto',
  background: '#f9f4ff',
  borderRadius: '16px',
  boxShadow: '0 8px 20px rgba(106, 13, 173, 0.1)'
};
const titleStyle = { textAlign: 'center', color: '#4B0082', marginBottom: '1.5rem' };
const inputStyle = { width: '100%', padding: '0.8rem', margin: '0.5rem 0 1rem 0', borderRadius: '8px', border: '1px solid #ccc', fontSize: '1rem', outlineColor: '#6a0dad' };
const botaoStyle = { background: '#c080ff', border: 'none', borderRadius: '8px', padding: '0.8rem 1.2rem', color: '#fff', fontWeight: '600', cursor: 'pointer', fontSize: '16px', transition: '0.2s ease-in-out' };
const editarBotaoStyle = {
  background: '#c080ff',
  border: 'none',
  borderRadius: '12px',
  padding: '0.8rem 1.5rem',
  color: '#fff',
  fontWeight: '700',
  cursor: 'pointer',
  fontSize: '16px',
  transition: 'all 0.2s ease-in-out',
  boxShadow: '0 4px 12px rgba(106, 13, 173, 0.3)',
};
const erroStyle = { color: '#b00020', fontWeight: '600', textAlign: 'center', marginBottom: '1rem' };
const sucessoStyle = { color: '#008000', fontWeight: '600', textAlign: 'center', marginBottom: '1rem' };
