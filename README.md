# PLAGE System — site institucional

Site da [PLAGE System](https://plagesystem.com.br), publicado na Vercel a partir da branch `main`.

## Como editar o conteúdo

Quase todo o texto está em `src/react-app/data/site.ts`:

- `company`: telefone, e-mail, endereço e redes sociais.
- `audiences`, `capabilities` e `solutions`: públicos atendidos, o que a empresa faz e as soluções exibidas.
- `data/projects.ts`: modelos de projetos e modelos de sites exibidos em `/projetos`.


O blog fica em `/blog`. A lista de artigos está em `src/react-app/data/blog.ts` e o texto de cada um em
`src/react-app/blog/`. O artigo entra sozinho na listagem, no `sitemap.xml` e nos dados para o Google.
Cada capa é uma foto real em `public/img/blog/` (1280 x 720): `nome.webp`, `nome-640.webp` e `nome.jpg`, esta para a
prévia do link. Use fotos com licença livre e informe o autor. O blog não tem anúncios.

Títulos e descrições para o Google ficam em `src/react-app/data/seo.ts`.

## Como funciona

- React + TypeScript + Vite + Tailwind CSS.
- No build, `scripts/prerender.mjs` gera um HTML completo para cada página, com título, descrição,
  Open Graph e dados estruturados (schema.org), além do `sitemap.xml`.
- Não há backend nem chaves de API. O formulário de contato monta a mensagem e abre o WhatsApp.
- `vercel.json` define cabeçalhos de segurança (CSP, HSTS, X-Frame-Options etc.) e redireciona as antigas
  URLs (`/produtos`, `/projetos`, `/servicos`) para `/solucoes`.

## Rodar localmente

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera a pasta dist/
npm run preview  # testa o build
```

> Nunca coloque chaves ou senhas em arquivos dentro de `src/`: tudo ali vai para o navegador do visitante.
> Se um dia precisar de uma chave, use uma função de servidor (Vercel Functions) e variáveis de ambiente.
