# PLAGE System — site institucional

Site da [PLAGE System](https://plagesystem.com.br), publicado na Vercel a partir da branch `main`.

## Como editar o conteúdo

Quase todo o texto está em `src/react-app/data/site.ts`:

- `company`: telefone, e-mail, endereço e redes sociais.
- `projects`: os projetos exibidos no site (cada um gera uma página em `/projetos/<slug>`).
- `services`: os serviços e o que é entregue em cada um.

Títulos e descrições para o Google ficam em `src/react-app/data/seo.ts`.

## Como funciona

- React + TypeScript + Vite + Tailwind CSS.
- No build, `scripts/prerender.mjs` gera um HTML completo para cada página, com título, descrição,
  Open Graph e dados estruturados (schema.org), além do `sitemap.xml`.
- Não há backend nem chaves de API. O formulário de contato monta a mensagem e abre o WhatsApp.
- `vercel.json` define cabeçalhos de segurança (CSP, HSTS, X-Frame-Options etc.) e redireciona as antigas
  URLs `/produtos` para `/projetos`.

## Rodar localmente

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera a pasta dist/
npm run preview  # testa o build
```

> Nunca coloque chaves ou senhas em arquivos dentro de `src/`: tudo ali vai para o navegador do visitante.
> Se um dia precisar de uma chave, use uma função de servidor (Vercel Functions) e variáveis de ambiente.
