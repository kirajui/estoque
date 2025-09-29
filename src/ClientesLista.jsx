import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function ClientesList() {
  const [clientes, setClientes] = useState([]);
  const [erro, setErro] = useState("");
  const [busca, setBusca] = useState("");
  const [aberto, setAberto] = useState(null);
  const navigate = useNavigate();

  // 👉 estados para edição
  const [clienteEdit, setClienteEdit] = useState(null);
  const [form, setForm] = useState({
    id: "",
    nome: "",
    sobrenome: "",
    cpf: "",
    telefone: "",
    email: "",
    bairro: "",
    cidade: "",
    estado: "",
    pais: ""
  });

  useEffect(() => {
    async function fetchClientes() {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(
          "http://localhost:3000/clientescadastro/listar",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const data = response.data.data || response.data;
        setClientes(data);
      } catch (err) {
        setErro("❌ Erro ao carregar clientes");
        console.error(err);
      }
    }
    fetchClientes();
  }, []);

  // 🔑 Função para ir para Tela Inicial SEM deslogar
  function handleGoTelaInicial() {
    navigate("/tela-inicial");
  }

  // 🔎 busca em nome, sobrenome e CPF
  const clientesFiltrados = clientes.filter((c) => {
    const termo = busca.toLowerCase();
    return (
      c.nome?.toLowerCase().includes(termo) ||
      c.sobrenome?.toLowerCase().includes(termo) ||
      c.cpf?.toLowerCase().includes(termo)
    );
  });

  // 🔑 DESATIVAR cliente (ativo = false)
  async function desativarCliente(id, nome) {
    if (window.confirm(`Deseja realmente desativar ${nome}?`)) {
      try {
        const token = localStorage.getItem("token");
        await axios.patch(
          `http://localhost:3000/clientescadastro/${id}/desativar`,
          {},
          { headers: { Authorization: `Bearer ${token}` } }
        );
        // remove da lista da tela (a API já filtra só ativos)
        setClientes((prev) => prev.filter((c) => c.id !== id));
        setAberto(null);
      } catch (err) {
        alert("❌ Erro ao desativar cliente");
        console.error(err);
      }
    }
  }

  function editarCliente(cliente) {
    setClienteEdit(cliente);
    setForm({
      id: cliente.id,
      nome: cliente.nome,
      sobrenome: cliente.sobrenome,
      cpf: cliente.cpf,
      telefone: cliente.telefone,
      email: cliente.email,
      bairro: cliente.bairro || "",
      cidade: cliente.cidade || "",
      estado: cliente.estado || "",
      pais: cliente.pais || ""
    });
  }

  async function salvarEdicao(e) {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:3000/clientescadastro/${form.id}`,
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setClientes((prev) =>
        prev.map((c) => (c.id === form.id ? { ...c, ...form } : c))
      );
      setClienteEdit(null);
      alert("✅ Cliente atualizado com sucesso!");
    } catch (err) {
      console.error(err);
      alert("❌ Erro ao atualizar cliente");
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>👥 Lista de Clientes</h2>
        <button style={styles.botaoSair} onClick={handleGoTelaInicial}>
          ⬅️ Tela Inicial
        </button>
      </div>

      <input
        type="text"
        placeholder="🔍 Buscar por nome, sobrenome ou CPF..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        style={styles.input}
      />
      {erro && <p style={styles.erro}>{erro}</p>}

      <ul style={styles.lista}>
        {clientesFiltrados.map((cliente) => (
          <li key={cliente.id} style={styles.card}>
            <h3 style={styles.nome}>{cliente.nome}</h3>
            <p style={styles.info}><strong>📄 CPF:</strong> {cliente.cpf}</p>

            <div style={styles.botoesContainer}>
              <button
                style={styles.botaoInfo}
                onClick={() =>
                  setAberto(aberto === cliente.id ? null : cliente.id)
                }
              >
                {aberto === cliente.id ? "Ocultar" : "Mais informações"}
              </button>
            </div>

            {aberto === cliente.id && (
              <div style={styles.detalheBox}>
                <p><strong>Nome:</strong> {cliente.nome}</p>
                <p><strong>Sobrenome:</strong> {cliente.sobrenome}</p>
                <p><strong>CPF:</strong> {cliente.cpf}</p>
                <p><strong>Telefone:</strong> {cliente.telefone}</p>
                <p><strong>Email:</strong> {cliente.email}</p>
                <p><strong>Bairro:</strong> {cliente.bairro || "-"}</p>
                <p><strong>Cidade:</strong> {cliente.cidade || "-"}</p>
                <p><strong>Estado:</strong> {cliente.estado || "-"}</p>
                <p><strong>País:</strong> {cliente.pais}</p>
                <p>
                  <strong>Criado em:</strong>{" "}
                  {new Date(cliente.criadoEm).toLocaleString()}
                </p>

                <div style={styles.acoesDetalhe}>
                  <button
                    style={styles.botaoEditar}
                    onClick={() => editarCliente(cliente)}
                  >
                    ✏️ Editar
                  </button>
                  <button
                    style={styles.botaoExcluir}
                    onClick={() => desativarCliente(cliente.id, cliente.nome)}
                  >
                    🗑️ Desativar
                  </button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>

      {/* 👉 Modal de edição */}
      {clienteEdit && (
        <div style={overlay}>
          <form style={modal} onSubmit={salvarEdicao}>
            <h3>Editar Cliente</h3>
            <input name="nome" value={form.nome}
              onChange={(e) => setForm({ ...form, nome: e.target.value })}
              placeholder="Nome" />
            <input name="sobrenome" value={form.sobrenome}
              onChange={(e) => setForm({ ...form, sobrenome: e.target.value })}
              placeholder="Sobrenome" />
            <input name="cpf" value={form.cpf}
              onChange={(e) => setForm({ ...form, cpf: e.target.value })}
              placeholder="CPF" />
            <input name="telefone" value={form.telefone}
              onChange={(e) => setForm({ ...form, telefone: e.target.value })}
              placeholder="Telefone" />
            <input name="email" value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="Email" />
            <input name="bairro" value={form.bairro}
              onChange={(e) => setForm({ ...form, bairro: e.target.value })}
              placeholder="Bairro" />
            <input name="cidade" value={form.cidade}
              onChange={(e) => setForm({ ...form, cidade: e.target.value })}
              placeholder="Cidade" />
            <input name="estado" value={form.estado}
              onChange={(e) => setForm({ ...form, estado: e.target.value })}
              placeholder="Estado" />
            <input name="pais" value={form.pais}
              onChange={(e) => setForm({ ...form, pais: e.target.value })}
              placeholder="País" />
            <div style={{ marginTop: "1rem", display: "flex", gap: "1rem" }}>
              <button type="submit">💾 Salvar</button>
              <button type="button" onClick={() => setClienteEdit(null)}>Cancelar</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { padding: "2rem", paddingLeft: "200px", backgroundColor: "#f4f4f4", minHeight: "100vh" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" },
  title: { fontSize: "28px", color: "#4B0082" },
  botaoSair: {
    background: "#6c63ff",
    border: "none",
    borderRadius: "8px",
    padding: "0.6rem 1.2rem",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
    fontSize: "16px"
  },
  input: { width: "100%", padding: "0.8rem", marginBottom: "1rem", borderRadius: "8px", border: "1px solid #ccc" },
  erro: { color: "#b00020", marginBottom: "1.5rem", textAlign: "center" },
  lista: { listStyle: "none", padding: 0, margin: 0,
           display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
           gap: "1.6rem" },
  card: { backgroundColor: "#fff", borderRadius: "16px",
          boxShadow: "0 8px 20px rgba(106, 13, 173, 0.15)", padding: "1.5rem" },
  nome: { margin: 0, marginBottom: "0.6rem", fontSize: "20px",
          color: "#4b0073", fontWeight: "700" },
  info: { margin: "0.3rem 0", fontSize: "15px", color: "#333" },
  botoesContainer: { display: "flex", gap: "0.8rem", marginTop: "1rem" },
  botaoInfo: {
    background: "#9b59b6", border: "none", borderRadius: "8px",
    padding: "0.5rem 1rem", color: "#fff", fontWeight: "600",
    cursor: "pointer", fontSize: "16px"
  },
  detalheBox: {
    marginTop: "1rem",
    padding: "0.8rem",
    backgroundColor: "#f9f9f9",
    borderRadius: "8px",
    boxShadow: "0 0 6px rgba(0,0,0,0.1)"
  },
  acoesDetalhe: {
    display: "flex",
    gap: "0.8rem",
    marginTop: "1rem",
    justifyContent: "flex-end"
  },
  botaoEditar: {
    background: "#6c63ff",
    border: "none",
    borderRadius: "8px",
    padding: "0.5rem 1rem",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
    fontSize: "16px"
  },
  botaoExcluir: {
    background: "#e57373",
    border: "none",
    borderRadius: "8px",
    padding: "0.5rem 1rem",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
    fontSize: "16px"
  }
};

const overlay = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 999
};

const modal = {
  background: "#fff",
  padding: "2rem",
  borderRadius: "12px",
  display: "flex",
  flexDirection: "column",
  gap: "0.8rem",
  minWidth: "300px"
};
