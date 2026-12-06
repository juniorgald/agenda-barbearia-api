# API Agenda Barbearia

API REST para agendamentos de barbearia. Trabalho de Dispositivos Móveis (IFPE).

## Tecnologias
- Node.js + TypeScript
- Express
- MongoDB (Mongoose)
- tsx

## Estrutura
```
src/
├── config/banco.ts           # conexão MongoDB
├── models/Agendamento.ts     # schema
├── services/agendamentoServico.ts   # lógica do banco
├── controllers/agendamentoControlador.ts  # recebe requests
├── routes/agendamentoRotas.ts         # define rotas
└── servidor.ts               # entry point
```

## Endpoints

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/agendamentos` | Lista todos |
| GET | `/agendamentos/:id` | Busca por ID |
| POST | `/agendamentos` | Cria novo |
| PUT | `/agendamentos/:id` | Atualiza tudo |
| DELETE | `/agendamentos/:id` | Remove |
| PATCH | `/agendamentos/:id/alternar-status` | Troca confirmado |

Documentação completa em `DOCUMENTACAO_API.md`.

## Como rodar local

```bash
# 1. Instalar dependências
npm install

# 2. Configurar variáveis de ambiente
cp .env.example .env
# Edite .env com sua MONGODB_URI do MongoDB Atlas

# 3. Rodar em desenvolvimento (hot reload)
npm run dev

# Ou compilar e rodar em produção
npm run build
npm start
```

O servidor sobe em `http://localhost:3000` (ou a PORTA definida no .env).