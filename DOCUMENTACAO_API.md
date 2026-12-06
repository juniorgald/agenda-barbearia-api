# Documentação da API - Agenda Barbearia

## Endpoints

### 1. Listar todos agendamentos
- **Método:** GET
- **URL:** `/agendamentos`
- **O que faz:** Retorna todos os agendamentos cadastrados, ordenados por data e horário
- **Parâmetros:** nenhum
- **Resposta (200):**
```json
[
  {
    "_id": "65a1b2c3d4e5f6789012345",
    "cliente": "João Silva",
    "servico": "Corte",
    "data": "25/12/2026",
    "horario": "14:00",
    "confirmado": false
  }
]
```

---

### 2. Buscar agendamento por ID
- **Método:** GET
- **URL:** `/agendamentos/:id`
- **O que faz:** Retorna um agendamento específico
- **Parâmetros de rota:** `id` (obrigatório)
- **Resposta (200):** igual ao item acima
- **Erro (404):** `{ "mensagem": "Agendamento não encontrado" }`

---

### 3. Criar agendamento
- **Método:** POST
- **URL:** `/agendamentos`
- **O que faz:** Cadastra novo agendamento
- **Body (JSON):**
```json
{
  "cliente": "João Silva",
  "servico": "Corte",
  "data": "25/12/2026",
  "horario": "14:00"
}
```
- **Campos obrigatórios:** todos
- **Resposta (201):** retorna o agendamento criado com `_id` e `confirmado: false`

---

### 4. Atualizar agendamento (PUT)
- **Método:** PUT
- **URL:** `/agendamentos/:id`
- **O que faz:** Substitui todos os dados do agendamento
- **Parâmetros de rota:** `id`
- **Body (JSON):** mesmos campos do POST + `confirmado` (opcional)
- **Resposta (200):** agendamento atualizado
- **Erro (404):** não encontrado

---

### 5. Excluir agendamento
- **Método:** DELETE
- **URL:** `/agendamentos/:id`
- **O que faz:** Remove permanentemente
- **Parâmetros de rota:** `id`
- **Resposta (204):** sem conteúdo
- **Erro (404):** não encontrado

---

### 6. Alternar status confirmado
- **Método:** PATCH
- **URL:** `/agendamentos/:id/alternar-status`
- **O que faz:** Troca `confirmado` entre true/false
- **Parâmetros de rota:** `id`
- **Resposta (200):** agendamento com status alterado

---

## Códigos de status usados

| Código | Significado |
|--------|-------------|
| 200 | OK |
| 201 | Criado |
| 204 | Sem conteúdo (delete ok) |
| 400 | Dados inválidos |
| 404 | Não encontrado |
| 500 | Erro do servidor |

---

## Formato dos dados

- **Data:** DD/MM/AAAA (ex: 25/12/2026)
- **Horário:** HH:MM 24h (ex: 14:00, 09:30)

---

## Exemplos curl

```bash
# Listar
curl http://localhost:3000/agendamentos

# Buscar por ID
curl http://localhost:3000/agendamentos/ID_AQUI

# Criar
curl -X POST http://localhost:3000/agendamentos \
  -H "Content-Type: application/json" \
  -d '{"cliente":"João","servico":"Corte","data":"25/12/2026","horario":"14:00"}'

# Atualizar
curl -X PUT http://localhost:3000/agendamentos/ID_AQUI \
  -H "Content-Type: application/json" \
  -d '{"cliente":"João","servico":"Corte + Barba","data":"26/12/2026","horario":"15:00","confirmado":true}'

# Deletar
curl -X DELETE http://localhost:3000/agendamentos/ID_AQUI

# Alternar status
curl -X PATCH http://localhost:3000/agendamentos/ID_AQUI/alternar-status
```