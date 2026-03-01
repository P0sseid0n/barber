# ✂️ Barber

Sistema de agendamento para barbearia, onde clientes podem agendar horários e o barbeiro gerencia sua agenda através de um painel.

## 🛠️ Tecnologias

- [Nuxt 3](https://nuxt.com/)
- [Vue 3](https://vuejs.org/)
- [Nuxt UI](https://ui.nuxt.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Day.js](https://day.js.org/)

## ✨ Funcionalidades

- 📅 Agendamento de horários pelo cliente
- 📱 Verificação de telefone via código SMS
- 🕐 Consulta de horários disponíveis por dia
- 📊 Painel administrativo para o barbeiro
- 🔐 Autenticação via número de telefone

## 📋 Pré-requisitos

- Node.js 18+
- npm

## 🚀 Instalação

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em `http://localhost:3000`.

## 📜 Scripts

| Comando           | Descrição                            |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Inicia o servidor de desenvolvimento |
| `npm run build`   | Compila para produção                |
| `npm run preview` | Pré-visualiza o build de produção    |

## 📁 Estrutura do Projeto

```
├── components/      # Componentes Vue
├── composables/     # Composables (useApi)
├── middleware/       # Middlewares de rota
├── pages/           # Páginas da aplicação
│   ├── entrar.vue         # Login por telefone
│   ├── agendamento/       # Fluxo de agendamento
│   └── painel/            # Painel do barbeiro
├── services/        # Serviços de comunicação com a API
└── assets/css/      # Estilos globais
```
