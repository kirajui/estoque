import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function ListaCategorias() {
  const [categorias, setCategorias] = useState([]);
  const [erro, setErro] = useState("");
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState({ nome: "", descricao: "" });
  const navigate = useNavigate(); // ✅ para voltar à TelaInicial

  useEffect(() => {
    buscarCategorias();
  }, []);

  async function buscarCategorias() {
    try {
      const token = localStorage.getItem("token");
      const { data } = await axios.get(
        "http://localhost:3000/categoria/listar",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCategorias(Array.isArray(data) ? data : data.data || []);
    } catch (err) {
      console.error("❌ Erro ao buscar categorias:", err);
      if (err.response?.status === 401) {
        setErro("⚠️ Você precisa estar logado para ver as categorias.");
      } else {
        setErro("❌ Erro ao carregar categorias.");
      }
    }
  }

  async function apagarCategoria(id, nome) {
    if (!window.confirm(`Tem certeza que deseja apagar "${nome}"?`)) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:3000/categoria/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCategorias((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      console.error("Erro ao apagar:", err);
      alert("❌ Não foi possível apagar a categoria.");
    }
  }

  function abrirEdicao(cat) {
    setEditando(cat);
    setForm({ nome: cat.nome, descricao: cat.descricao });
  }

  async function salvarEdicao(e) {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:3000/categoria/${editando.id}`,
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCategorias((prev) =>
        prev.map((c) =>
          c.id === editando.id ? { ...c, nome: form.nome, descricao: form.descricao } : c
        )
      );
      setEditando(null);
    } catch (err) {
      console.error("Erro ao editar:", err);
      alert("❌ Não foi possível editar a categoria.");
    }
  }

  if (erro) {
    return (
      <div style={{ color: "red", textAlign: "center", padding: "20px" }}>
        {erro}
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "0 auto",
        padding: "20px",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      {/* ✅ Cabeçalho com botão Voltar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ color: "#4B0082" }}>📋 Categorias</h2>
        <button
          onClick={() => navigate("/telainicial")}
          style={botaoVoltar}
        >
          ⬅ Voltar
        </button>
      </div>

      {categorias.length === 0 ? (
        <p style={{ textAlign: "center", marginTop: "20px", color: "#555" }}>
          Nenhuma categoria cadastrada.
        </p>
      ) : (
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            marginTop: "20px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "16px",
          }}
        >
          {categorias.map((cat) => (
            <li
              key={cat.id}
              style={{
                background: "#f9f9f9",
                padding: "16px",
                borderRadius: "8px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
              }}
            >
              <strong style={{ color: "#4B0082", fontSize: "18px" }}>
                {cat.nome}
              </strong>
              <p style={{ margin: "8px 0", color: "#555" }}>
                {cat.descricao || "Sem descrição"}
              </p>

              <div style={{ marginTop: "12px", display: "flex", gap: "10px" }}>
                <button style={botaoEditar} onClick={() => abrirEdicao(cat)}>
                  ✏️ Editar
                </button>
                <button style={botaoApagar} onClick={() => apagarCategoria(cat.id, cat.nome)}>
                  🗑️ Apagar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {editando && (
        <div style={overlay}>
          <form style={modal} onSubmit={salvarEdicao}>
            <h3>Editar Categoria</h3>
            <input
              type="text"
              value={form.nome}
              onChange={(e) => setForm({ ...form, nome: e.target.value })}
              placeholder="Nome"
              style={campo}
              required
            />
            <textarea
              value={form.descricao}
              onChange={(e) => setForm({ ...form, descricao: e.target.value })}
              placeholder="Descrição"
              style={{ ...campo, minHeight: "80px" }}
              required
            />
            <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
              <button type="submit" style={botaoSalvar}>💾 Salvar</button>
              <button type="button" onClick={() => setEditando(null)} style={botaoCancelar}>
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

/* 🎨 Estilos */
const botaoVoltar = {
  padding: "8px 14px",
  border: "none",
  borderRadius: "6px",
  background: "#9b59b6",
  color: "#fff",
  cursor: "pointer",
  fontWeight: "600",
};
const botaoEditar = {
  padding: "8px 14px",
  border: "none",
  borderRadius: "6px",
  background: "#6c63ff",
  color: "#fff",
  cursor: "pointer",
  fontWeight: "600",
};
const botaoApagar = {
  padding: "8px 14px",
  border: "none",
  borderRadius: "6px",
  background: "#e57373",
  color: "#fff",
  cursor: "pointer",
  fontWeight: "600",
};
const botaoSalvar = {
  padding: "8px 16px",
  border: "none",
  borderRadius: "6px",
  background: "#4caf50",
  color: "#fff",
  fontWeight: "600",
  cursor: "pointer",
};
const botaoCancelar = {
  padding: "8px 16px",
  border: "none",
  borderRadius: "6px",
  background: "#aaa",
  color: "#fff",
  fontWeight: "600",
  cursor: "pointer",
};
const overlay = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0,0,0,0.4)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 999,
};
const modal = {
  background: "#fff",
  padding: "20px",
  borderRadius: "10px",
  width: "320px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
};
const campo = {
  width: "100%",
  padding: "8px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};
