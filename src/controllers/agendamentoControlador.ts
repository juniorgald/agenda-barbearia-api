import { Request, Response } from "express";
import * as agendamentoServico from "../services/agendamentoServico.js";

export async function listar(req: Request, res: Response) {
  try {
    const agendamentos = await agendamentoServico.recuperarTodos();
    return res.status(200).json(agendamentos);
  } catch (erro) {
    console.error(erro);
    return res.status(500).json({ mensagem: "Erro ao listar agendamentos" });
  }
}

export async function buscarPorId(req: Request, res: Response) {
  try {
    const id = String(req.params.id);
    const agendamento = await agendamentoServico.recuperarPorId(id);

    if (!agendamento) {
      return res.status(404).json({ mensagem: "Agendamento não encontrado" });
    }

    return res.status(200).json(agendamento);
  } catch (erro) {
    console.error(erro);
    return res.status(500).json({ mensagem: "Erro ao buscar agendamento" });
  }
}

export async function criar(req: Request, res: Response) {
  try {
    const { cliente, servico, data, horario } = req.body;

    if (!cliente || !servico || !data || !horario) {
      return res.status(400).json({ mensagem: "Todos os campos são obrigatórios" });
    }

    const agendamento = await agendamentoServico.cadastrar({ cliente, servico, data, horario });
    return res.status(201).json(agendamento);
  } catch (erro) {
    console.error(erro);
    return res.status(500).json({ mensagem: "Erro ao criar agendamento" });
  }
}

export async function atualizar(req: Request, res: Response) {
  try {
    const id = String(req.params.id);
    const dados = req.body;

    const agendamento = await agendamentoServico.atualizarPorId(id, dados);

    if (!agendamento) {
      return res.status(404).json({ mensagem: "Agendamento não encontrado" });
    }

    return res.status(200).json(agendamento);
  } catch (erro) {
    console.error(erro);
    return res.status(500).json({ mensagem: "Erro ao atualizar agendamento" });
  }
}

export async function remover(req: Request, res: Response) {
  try {
    const id = String(req.params.id);
    const agendamento = await agendamentoServico.removerPorId(id);

    if (!agendamento) {
      return res.status(404).json({ mensagem: "Agendamento não encontrado" });
    }

    return res.status(204).send();
  } catch (erro) {
    console.error(erro);
    return res.status(500).json({ mensagem: "Erro ao remover agendamento" });
  }
}

export async function alternarStatus(req: Request, res: Response) {
  try {
    const id = String(req.params.id);
    const agendamento = await agendamentoServico.alternarConfirmado(id);

    if (!agendamento) {
      return res.status(404).json({ mensagem: "Agendamento não encontrado" });
    }

    return res.status(200).json(agendamento);
  } catch (erro) {
    console.error(erro);
    return res.status(500).json({ mensagem: "Erro ao alternar status" });
  }
}