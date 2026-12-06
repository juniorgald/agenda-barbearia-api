import express from "express";
import cors from "cors";
import "dotenv/config";
import agendamentoRotas from "./routes/agendamentoRotas.js";
import { conectarBanco } from "./config/banco.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/agendamentos", agendamentoRotas);

app.get("/", (_req, res) => {
  res.json({ mensagem: "API Agenda Barbearia funcionando!" });
});

async function iniciarServidor() {
  try {
    await conectarBanco();

    const porta = process.env.PORTA || 3000;
    app.listen(porta, () => {
      console.log(`Servidor rodando na porta ${porta}`);
    });
  } catch (erro) {
    console.error("Erro ao iniciar servidor:", erro);
    process.exit(1);
  }
}

iniciarServidor();