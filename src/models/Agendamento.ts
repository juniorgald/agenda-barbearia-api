import { Schema, model, Document } from "mongoose";

export interface IAgendamento extends Document {
  cliente: string;
  servico: string;
  data: string;
  horario: string;
  confirmado: boolean;
}

const agendamentoSchema = new Schema<IAgendamento>({
  cliente: { type: String, required: true, trim: true },
  servico: { type: String, required: true },
  data: { type: String, required: true },
  horario: { type: String, required: true },
  confirmado: { type: Boolean, default: false },
});

export const Agendamento = model<IAgendamento>("Agendamento", agendamentoSchema);