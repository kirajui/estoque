import { Link } from "react-router-dom";
import React from "react";

const linkBaseStyle = {
  color: "#f3e8ff",
  textDecoration: "none",
  display: "block",
  padding: "10px 0",
  fontWeight: "600",
  borderRadius: "6px",
  transition: "background 0.3s ease",
};

export default function Sidebar({ onLogout }) {
  const sidebarStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "220px",
    height: "100vh",
    background: "linear-gradient(180deg, #6a0dad 0%, #520c8c 100%)",
    color: "#fff",
    padding: "20px",
    boxSizing: "border-box",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    boxShadow: "4px 0 12px rgba(0,0,0,0.2)",
  };

  const menuItems = [
    { to: "/tela-inicial", text: "Início" },
    { to: "/criarcategoria", text: "Criar Categoria" },
    { to: "/cadastrofornecedor", text: "Cadastrar Fornecedor" },
    { to: "/cadastroproduto", text: "Cadastro de Produto" },
    { to: "/saidaproduto", text: "Saídas/Entradas" },
    { to: "/clienteformulario", text: "Criar Cliente" },
  ];

  return (
    <div style={sidebarStyle}>
      <div>
        <h2
          style={{
            color: "#fff",
            marginBottom: "1rem",
            textAlign: "center",
            fontWeight: 700,
          }}
        >
          📦 Estoque
        </h2>

        <nav>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {menuItems.map((item) => (
              <li key={item.to} style={{ marginBottom: "6px" }}>
                <Link
                  to={item.to}
                  style={linkBaseStyle}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background =
                      "rgba(255, 255, 255, 0.15)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "transparent")
                  }
                >
                  {item.text}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <button
        type="button"
        onClick={onLogout}
        style={{
          padding: "12px",
          backgroundColor: "#ff4d6e",
          color: "#fff",
          border: "none",
          width: "100%",
          cursor: "pointer",
          borderRadius: "6px",
          fontWeight: "600",
          boxShadow: "0 4px 12px rgba(255, 77, 110, 0.4)",
          transition: "background-color 0.3s ease, transform 0.2s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "#e63956";
          e.currentTarget.style.transform = "scale(1.03)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "#ff4d6e";
          e.currentTarget.style.transform = "scale(1)";
        }}
      >
        Sair
      </button>
    </div>
  );
}
