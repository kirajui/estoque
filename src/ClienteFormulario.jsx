import { useState, useEffect } from "react";
import {
  TextField,
  Button,
  Typography,
  Paper,
  Grid,
  Snackbar,
  Alert,
} from "@mui/material";

// 👉 Validação oficial de CPF
function validarCPF(cpf) {
  cpf = cpf.replace(/[^\d]+/g, "");
  if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) return false;
  let soma = 0, resto;
  for (let i = 1; i <= 9; i++) soma += parseInt(cpf[i - 1]) * (11 - i);
  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== parseInt(cpf[9])) return false;
  soma = 0;
  for (let i = 1; i <= 10; i++) soma += parseInt(cpf[i - 1]) * (12 - i);
  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  return resto === parseInt(cpf[10]);
}

// 👉 Validação de telefone (Brasil)
function validarTelefone(telefone) {
  const numeros = telefone.replace(/\D/g, "");
  // precisa ter 10 (fixo) ou 11 (celular) dígitos
  if (numeros.length < 10 || numeros.length > 11) return false;

  // DDD válido (11 a 99)
  const ddd = parseInt(numeros.substring(0, 2), 10);
  if (ddd < 11 || ddd > 99) return false;

  // Se for celular (11 dígitos), o terceiro dígito precisa ser 9
  if (numeros.length === 11 && numeros[2] !== "9") return false;

  return true;
}

// 👉 Máscara de CPF
function maskCPF(value) {
  return value
    .replace(/\D/g, "")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

// 👉 Máscara de telefone
function maskTelefone(value) {
  value = value.replace(/\D/g, "");
  if (value.length > 10) {
    return value.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3").substring(0, 15);
  }
  return value.replace(/(\d{2})(\d{4})(\d{4})/, "($1) $2-$3").substring(0, 14);
}

export default function ClienteForm({ clienteEdit, onSave }) {
  const [form, setForm] = useState({
    nome: "",
    sobrenome: "",
    cpf: "",
    telefone: "",
    email: "",
    bairro: "",
    cidade: "",
    estado: "",
    pais: "",
  });

  const [errors, setErrors] = useState({});
  const [openSnack, setOpenSnack] = useState(false);

  useEffect(() => {
    if (clienteEdit) {
      setForm((prev) => ({ ...prev, ...clienteEdit }));
    }
  }, [clienteEdit]);

  function handleChange(e) {
    const { name, value } = e.target;
    let newValue = value;
    if (name === "cpf") newValue = maskCPF(value);
    if (name === "telefone") newValue = maskTelefone(value);
    setForm((prev) => ({ ...prev, [name]: newValue }));
  }

  function validarCampos() {
    const newErrors = {};
    if (!validarCPF(form.cpf)) newErrors.cpf = "CPF inválido";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "E-mail inválido";
    if (!validarTelefone(form.telefone))
      newErrors.telefone = "Telefone inválido";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validarCampos()) return;

    try {
      await onSave(form);
      setForm({
        nome: "",
        sobrenome: "",
        cpf: "",
        telefone: "",
        email: "",
        bairro: "",
        cidade: "",
        estado: "",
        pais: "",
      });
      setOpenSnack(true);
    } catch (err) {
      console.error("Erro ao salvar cliente:", err);
    }
  }

  return (
    <>
      <Paper
        elevation={4}
        sx={{
          maxWidth: 600,
          mx: "auto",
          p: 4,
          borderRadius: 3,
          background: "linear-gradient(135deg, #f3e8ff 0%, #ffffff 100%)",
        }}
      >
        <Typography
          variant="h6"
          align="center"
          gutterBottom
          sx={{ fontWeight: "bold", color: "#6a0dad" }}
        >
          {clienteEdit ? "✏️ Editar Cliente" : "➕ Cadastrar Cliente"}
        </Typography>

        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Nome"
                name="nome"
                value={form.nome}
                onChange={handleChange}
                required
                fullWidth
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                label="Sobrenome"
                name="sobrenome"
                value={form.sobrenome}
                onChange={handleChange}
                fullWidth
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                label="CPF"
                name="cpf"
                value={form.cpf}
                onChange={handleChange}
                required
                error={!!errors.cpf}
                helperText={errors.cpf}
                fullWidth
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                label="Telefone"
                name="telefone"
                value={form.telefone}
                onChange={handleChange}
                required
                error={!!errors.telefone}
                helperText={errors.telefone}
                fullWidth
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="E-mail"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                error={!!errors.email}
                helperText={errors.email}
                fullWidth
              />
            </Grid>

            {["bairro", "cidade", "estado", "pais"].map((field) => (
              <Grid key={field} item xs={12} sm={6}>
                <TextField
                  label={field.charAt(0).toUpperCase() + field.slice(1)}
                  name={field}
                  value={form[field]}
                  onChange={handleChange}
                  fullWidth
                />
              </Grid>
            ))}

            <Grid item xs={12}>
              <Button
                type="submit"
                variant="contained"
                fullWidth
                sx={{
                  mt: 2,
                  py: 1.5,
                  fontWeight: "bold",
                  backgroundColor: "#6a0dad",
                  "&:hover": { backgroundColor: "#520c8c" },
                }}
              >
                {clienteEdit ? "Atualizar Cliente" : "Criar Cliente"}
              </Button>
            </Grid>
          </Grid>
        </form>
      </Paper>

      <Snackbar
        open={openSnack}
        autoHideDuration={5000}
        onClose={() => setOpenSnack(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={() => setOpenSnack(false)}
          severity="success"
          icon={false}
          sx={{
            width: "100%",
            fontSize: "1.4rem",
            fontWeight: "bold",
            textAlign: "center",
            background: "linear-gradient(90deg, #6a0dad 0%, #520c8c 100%)",
            color: "#fff",
            boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
            borderRadius: "12px",
            padding: "1rem 2rem",
            letterSpacing: "0.5px"
          }}
        >
          Cliente salvo com sucesso!
        </Alert>
      </Snackbar>
    </>
  );
}
