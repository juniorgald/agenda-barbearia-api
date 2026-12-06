import { Agendamento, IAgendamento } from "../models/Agendamento.js";

export async function recuperarTodos(): Promise<IAgendamento[]> {
  return Agendamento.find().sort({ data: 1, horario: 1 });
}

export async function recuperarPorId(id: string): Promise<IAgendamento | null> {
  return Agendamento.findById(id);
}

export async function cadastrar(dados: {
  cliente: string;
  servico: string;
  data: string;
  horario: string;
}): Promise<IAgendamento> {
  return Agendamento.create({
    ...dados,
    cliente: dados.cliente.trim(),
    confirmado: false,
  });
}

export async function atualizarPorId(
  id: string,
  dados: Partial<IAgendamento>
): Promise<IAgendamento | null> {
  return Agendamento.findByIdAndUpdate(id, dados, { new: true });
}

export async function removerPorId(id: string): Promise<IAgendamento | null> {
  return Agendamento.findByIdAndDelete(id);
}

export async function alternarConfirmado(id: string): Promise<IAgendamento | null> {
  const agendamento = await Agendamento.findById(id);
  if (!agendamento) return null;

  agendamento.confirmado = !agendamento.confirmado;
  return agendamento.save();
}