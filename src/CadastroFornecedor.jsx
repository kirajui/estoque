import { useState } from 'react';

export default function CadastroFornecedor() {
  const [nome, setNome] = useState('');
  const [documento, setDocumento] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setMensagem('');

    if (!nome || !documento || !telefone || !email) {
      setMensagem('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem('token');

      if (!token) {
        setMensagem('Você precisa estar logada para cadastrar fornecedores.');
        setLoading(false);
        return;
      }

      const res = await fetch('http://localhost:3000/fornecedor/cadastro', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ nome, documento, telefone, email }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMensagem(data?.message || 'Erro ao cadastrar fornecedor.');
        setLoading(false);
        return;
      }

      setMensagem('Fornecedor cadastrado com sucesso!');
      setNome('');
      setDocumento('');
      setTelefone('');
      setEmail('');
    } catch (error) {
      console.error('Erro:', error);
      setMensagem('Erro de conexão com o servidor.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.title}>Cadastro de Fornecedor</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            placeholder="Nome *"
            value={nome}
            onChange={e => setNome(e.target.value)}
            style={styles.input}
            required
          />
          <input
            type="text"
            placeholder="Documento *"
            value={documento}
            onChange={e => setDocumento(e.target.value)}
            style={styles.input}
            required
          />
          <input
            type="tel"
            placeholder="Telefone *"
            value={telefone}
            onChange={e => setTelefone(e.target.value)}
            style={styles.input}
            required
          />
          <input
            type="email"
            placeholder="Email *"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={styles.input}
            required
          />
          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? 'Cadastrando...' : 'Cadastrar'}
          </button>
        </form>
        {mensagem && <p style={styles.mensagem}>{mensagem}</p>}
      </div>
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
  },
  container: {
    backgroundColor: '#fff',
    padding: '2rem',
    borderRadius: '10px',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
    width: '100%',
    maxWidth: '400px',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  title: {
    color: '#4B0082',
    marginBottom: '1.5rem',
    textAlign: 'center',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.8rem',
  },
  input: {
    padding: '0.7rem',
    fontSize: '1rem',
    borderRadius: '6px',
    border: '1px solid #ccc',
  },
  button: {
    padding: '0.8rem',
    fontSize: '1rem',
    borderRadius: '6px',
    border: 'none',
    backgroundColor: '#6a0dad',
    color: '#fff',
    cursor: 'pointer',
    fontWeight: 'bold',
    boxShadow: '0 4px 10px rgba(106, 13, 173, 0.4)',
    transition: 'background-color 0.3s ease',
  },
  mensagem: {
    marginTop: '1rem',
    fontSize: '1rem',
    color: 'red',
    textAlign: 'center',
  },
};
