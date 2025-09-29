import "./App.css";
import { useState, useEffect } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import axios from "axios";

// Páginas / Componentes
import TelaInicial        from './telainicial.jsx';
import CadastroCategoria  from './CadastroCategoria.jsx';
import SaidaProduto       from './SaidaEntrada.jsx';
import CadastroFornecedor from './CadastroFornecedor.jsx';
import Sidebar            from './Sidebar.jsx';
import LoginCadastro      from './logimCadastro.jsx';
import CadastroProduto    from './cadastroproduto.jsx';
import Estoque            from './Estoque.jsx';
import Fornecedores       from './fornecedores.jsx';
import Produto            from './Produto.jsx';
import Categoria          from './categoria.jsx';
// import ApagarProduto    from './ApagarProduto.jsx';
import ListaRetiradas     from './ListaRetiradas.jsx';

// ✅ Clientes
import ClientesLista      from './ClientesLista.jsx';
import ClienteFormulario  from './ClienteFormulario.jsx'

export default function App() {
  const [token, setToken] = useState(null);
  const navigate = useNavigate();

  const [clientes, setClientes] = useState([]);
  const [clienteEdit, setClienteEdit] = useState(null);

  // --- Carrega token salvo e clientes ---
  useEffect(() => {
    const tokenSalvo = localStorage.getItem("token");
    if (tokenSalvo) {
      setToken(tokenSalvo);
      carregarClientes(tokenSalvo);
    }
  }, []);

  function handleLogout() {
    localStorage.removeItem("token");
    setToken(null);
    navigate("/login");
  }

  function handleLoginSuccess() {
    const novoToken = localStorage.getItem("token");
    if (novoToken) {
      setToken(novoToken);
      carregarClientes(novoToken);
      navigate("/clienteformulario");
    }
  }

  async function carregarClientes(tok) {
    try {
      const { data } = await axios.get(
        "http://localhost:3000/clientescadastro/listar",
        {
          headers: { Authorization: `Bearer ${tok || token}` },
        }
      );
      setClientes(data);
    } catch (err) {
      console.error("Erro ao carregar clientes:", err);
    }
  }

  async function salvarCliente(form) {
    try {
      await axios.post(
        "http://localhost:3000/clientescadastro/criar",
        form,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      carregarClientes();
    } catch (err) {
      alert(err.response?.data?.error || err.message);
    }
  }

  function handleEditar(cliente) {
    setClienteEdit(cliente);
    navigate("/clienteformulario");
  }

  // --- JSX ---
  return (
    <>
      {token && <Sidebar onLogout={handleLogout} />}

      <div
        style={{
          marginLeft: token ? "220px" : "auto",
          padding: "1rem",
        }}
      >
        <Routes>
          {/* ✅ Página inicial: decide se mostra login ou formulário */}
          <Route
            path="/"
            element={
              token ? (
                <ClienteFormulario
                  onSave={salvarCliente}
                  clienteEdit={clienteEdit}
                />
              ) : (
                <LoginCadastro onLoginSuccess={handleLoginSuccess} />
              )
            }
          />

          {/* Login (rota explícita) */}
          <Route
            path="/login"
            element={<LoginCadastro onLoginSuccess={handleLoginSuccess} />}
          />

          {/* Outras rotas protegidas */}
          <Route path="/tela-inicial" element={<TelaInicial />} />
          <Route path="/criarcategoria" element={<CadastroCategoria />} />
          <Route path="/saidaproduto" element={<SaidaProduto />} />
          <Route path="/cadastrofornecedor" element={<CadastroFornecedor />} />
          <Route path="/cadastroproduto" element={<CadastroProduto />} />
          <Route path="/estoque" element={<Estoque />} />
          <Route path="/fornecedores" element={<Fornecedores />} />
          <Route path="/produtos" element={<Produto />} />
          <Route path="/categoria" element={<Categoria />} />
          <Route path="/listaretiradas" element={<ListaRetiradas />} />

          {/* Clientes */}
          <Route
            path="/clientes"
            element={
              <ClientesLista
                refresh={clientes.length}
                clientes={clientes}
                onEdit={handleEditar}
                onSaved={carregarClientes}
              />
            }
          />
          <Route
            path="/clienteformulario"
            element={
              <ClienteFormulario
                onSave={salvarCliente}
                clienteEdit={clienteEdit}
              />
            }
          />

          {/* ✅ Qualquer URL desconhecida redireciona para a raiz */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </>
  );
}

