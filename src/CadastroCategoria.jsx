import React, { useState } from "react";

export default function CadastroCategoria() {
  const [form, setForm] = useState({ nome: "", descricao: "" });
  const [mensagem, setMensagem] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!form.nome || !form.descricao) {
      setMensagem("⚠️ Preencha todos os campos!");
      return;
    }

    setLoading(true);

    try {
      // 🔑 Pega o token salvo no login
      const token = localStorage.getItem("token");

      const resp = await fetch("http://localhost:3000/categoria/cadastro", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // 👉 Envia o token no cabeçalho
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const dados = await resp.json();

      if (resp.ok) {
        setMensagem("✅ Categoria cadastrada com sucesso!");
        setForm({ nome: "", descricao: "" });
      } else {
        setMensagem(dados.message || "❌ Erro ao cadastrar categoria.");
      }
    } catch (err) {
      console.error("Erro na requisição:", err);
      setMensagem("❌ Erro ao conectar com o servidor.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.title}>Cadastro de Categoria</h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            name="nome"
            placeholder="Nome da Categoria"
            value={form.nome}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <textarea
            name="descricao"
            placeholder="Descrição"
            value={form.descricao}
            onChange={handleChange}
            style={{ ...styles.input, minHeight: "80px" }}
            required
          />
          <button
            type="submit"
            style={{ ...styles.button, opacity: loading ? 0.7 : 1 }}
            disabled={loading}
          >
            {loading ? "Cadastrando..." : "Cadastrar"}
          </button>
        </form>

        {mensagem && <p style={styles.message}>{mensagem}</p>}
      </div>
    </div>
  );
}

const styles = {
  page: {
    backgroundColor: "#f4f4f4",
    minHeight: "100vh",
    paddingLeft: "200px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  container: {
    backgroundColor: "#fff",
    padding: "2rem",
    borderRadius: "10px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    width: "100%",
    maxWidth: "450px",
    textAlign: "center",
  },
  title: {
    marginBottom: "1.5rem",
    color: "#4B0082",
    fontWeight: "bold",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  input: {
    padding: "0.7rem",
    fontSize: "1rem",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  button: {
    backgroundColor: "#6a0dad",
    color: "#fff",
    border: "none",
    padding: "0.8rem",
    borderRadius: "6px",
    fontSize: "1rem",
    cursor: "pointer",
    fontWeight: "bold",
    boxShadow: "0 4px 10px rgba(106, 13, 173, 0.4)",
    transition: "background-color 0.3s ease",
  },
  message: {
    marginTop: "1rem",
    fontSize: "1rem",
    color: "#333",
  },
};
