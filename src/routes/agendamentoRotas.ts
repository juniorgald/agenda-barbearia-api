import { Router } from "express";
import * as agendamentoControlador from "../controllers/agendamentoControlador.js";

const roteador = Router();

roteador.get("/", agendamentoControlador.listar);
roteador.get("/:id", agendamentoControlador.buscarPorId);
roteador.post("/", agendamentoControlador.criar);
roteador.put("/:id", agendamentoControlador.atualizar);
roteador.delete("/:id", agendamentoControlador.remover);
roteador.patch("/:id/alternar-status", agendamentoControlador.alternarStatus);

export default roteador;