# PLAGE System — Site de Soluções Digitais

Aplicação web desenvolvida para apresentar produtos, serviços e informações de contato da **PLAGE System**. Este repositório reúne a interface React e a estrutura de execução da aplicação.

## O que existe no projeto

- Página inicial e páginas institucionais.
- Catálogo de **produtos** e página de detalhes por rota.
- Página de **serviços** e formulário/área de **contato**.
- Componente de acesso ao WhatsApp.
- Estrutura de frontend e worker para a aplicação.

## Stack identificada no repositório

- **React 19**, **TypeScript**, **Vite** e **React Router**.
- **Tailwind CSS**, **Lucide React** e **Framer Motion**.
- **Hono** e **Zod** no conjunto de dependências.
- Ferramentas de desenvolvimento: **ESLint**, **TypeScript** e **Wrangler/Cloudflare**.

## Executar localmente

Pré-requisito: Node.js e npm em versões compatíveis com o projeto.

```bash
git clone https://github.com/JosielBarrosfoco/plage_system.git
cd plage_system
npm install
npm run dev
```

Para compilar e analisar o projeto:

```bash
npm run build
npm run lint
```

## Organização

- `src/react-app/pages/`: telas e rotas.
- `src/react-app/components/`: componentes reutilizáveis.
- `src/worker/`: código do worker.
- `src/shared/`: código compartilhado.
- `migrations/`: arquivos de migração presentes no repositório.

## Sobre minha atuação

Projeto relacionado ao desenvolvimento web e à apresentação de soluções digitais. Este repositório pode ser analisado para conhecer a organização da aplicação, o frontend React/TypeScript e os fluxos de navegação.

**Autor:** [Josiel Barros](https://github.com/JosielBarrosfoco) · [Portfólio](https://josielbarros.dev/)
