import { useState } from 'react';

export default function LoginCadastro({ onLoginSuccess }) {
  const [isCadastro, setIsCadastro] = useState(false);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [loading, setLoading] = useState(false);

  // ----- LOGIN -----
  const handleLogin = async (e) => {
    e.preventDefault();
    setMensagem('');
    setLoading(true);
    console.log('🔹 Chamando login...');

    try {
      const res = await fetch('http://localhost:3000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // .trim() remove espaços extras
        body: JSON.stringify({ email: email.trim(), senha: senha.trim() }),
      });

      console.log('🔹 Status backend (login):', res.status);

      const data = await res.json().catch(() => ({ message: 'Erro ao interpretar resposta' }));

      if (res.ok && data.token) {
        localStorage.setItem('token', data.token);
        setMensagem('Login realizado com sucesso!');
        console.log('✅ Login OK:', data);
        onLoginSuccess?.(); // sintaxe opcional
      } else {
        setMensagem(data.message || `Erro: ${res.status}`);
        console.error('❌ Erro do login:', data);
      }
    } catch (error) {
      console.error('❌ Erro de conexão (login):', error);
      setMensagem('Erro de conexão com o servidor.');
    } finally {
      setLoading(false);
    }
  };

  // ----- CADASTRO -----
  const handleCadastro = async (e) => {
    e.preventDefault();
    setMensagem('');
    setLoading(true);
    console.log('🔹 Chamando cadastro...');

    try {
      const res = await fetch('http://localhost:3000/cadastro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: nome.trim(),
          email: email.trim(),
          senha: senha.trim(),
        }),
      });

      console.log('🔹 Status backend (cadastro):', res.status);

      const data = await res.json().catch(() => ({ message: 'Erro ao interpretar resposta' }));

      if (res.ok) {
        setMensagem('Cadastro realizado com sucesso! Faça login.');
        setNome('');
        setEmail('');
        setSenha('');
        setIsCadastro(false);
        console.log('✅ Cadastro OK:', data);
      } else {
        setMensagem(data.message || `Erro: ${res.status}`);
        console.error('❌ Erro do cadastro:', data);
      }
    } catch (error) {
      console.error('❌ Erro de conexão (cadastro):', error);
      setMensagem('Erro de conexão com o servidor.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      {isCadastro ? (
        <form onSubmit={handleCadastro} style={styles.form}>
          <h2>Cadastro</h2>
          <input
            type="text"
            placeholder="Nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
            style={styles.input}
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
            style={styles.input}
          />
          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? 'Cadastrando...' : 'Cadastrar'}
          </button>

          <p style={styles.toggleText}>
            Já tem conta?{' '}
            <button
              type="button"
              onClick={() => { setIsCadastro(false); setMensagem(''); }}
              style={styles.toggleButton}
              disabled={loading}
            >
              Faça login
            </button>
          </p>

          {mensagem && <p style={styles.mensagem}>{mensagem}</p>}
        </form>
      ) : (
        <form onSubmit={handleLogin} style={styles.form}>
          <h2>Login</h2>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
            style={styles.input}
          />
          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? 'Entrando...' : 'Entrar'}
          </button>

          <p style={styles.toggleText}>
            Não tem conta?{' '}
            <button
              type="button"
              onClick={() => { setIsCadastro(true); setMensagem(''); }}
              style={styles.toggleButton}
              disabled={loading}
            >
              Cadastre-se
            </button>
          </p>

          {mensagem && <p style={styles.mensagem}>{mensagem}</p>}
        </form>
      )}
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    height: '100vh',
    justifyContent: 'center',
    alignItems: 'center',
    background: '#f0f2f5',
  },
  form: {
    background: '#fff',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    width: '320px',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  input: {
    padding: '0.75rem',
    fontSize: '1rem',
    borderRadius: '4px',
    border: '1px solid #ccc',
  },
  button: {
    padding: '0.75rem',
    fontSize: '1rem',
    borderRadius: '4px',
    border: 'none',
    backgroundColor: '#007bff',
    color: '#fff',
    cursor: 'pointer',
  },
  toggleText: { fontSize: '0.9rem', marginTop: '1rem' },
  toggleButton: {
    cursor: 'pointer',
    color: '#007bff',
    background: 'none',
    border: 'none',
    textDecoration: 'underline',
    padding: 0,
  },
  mensagem: { marginTop: '0.5rem', fontSize: '0.9rem', color: 'red' },
};
