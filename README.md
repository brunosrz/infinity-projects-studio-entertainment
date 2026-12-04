# Infinity Projects Studio Entertainment

Site oficial do estúdio independente Infinity Projects Studio Entertainment. Apresenta o estúdio, seus jogos e canais de contato em português e inglês. Português é o idioma padrão; inglês é a segunda opção.

## Tecnologias

- React 19, TanStack Start e TanStack Router
- TypeScript e Tailwind CSS v4
- Paraglide JS para mensagens em português (`pt`) e inglês (`en`)
- Motion para animações
- Vitest, Testing Library e axe para testes
- Nitro com deploy de produção na Vercel via GitHub Actions
- Scripts Python em `utils/` para traduções e geração de ativos

## Desenvolvimento local

Requer Node.js `26.13.1` e pnpm `11.5.0`.

```sh
pnpm install
pnpm dev
```

O servidor Vite fica disponível no endereço local exibido no terminal. Para gerar o build e executá-lo:

```sh
pnpm build
pnpm start
```

## Rotas

| Caminho                   | Conteúdo                                        |
| ------------------------- | ----------------------------------------------- |
| `/`                       | Página inicial do estúdio e destaques dos jogos |
| `/about`                  | Sobre a Infinity Projects                       |
| `/contact`                | Canais de contato                               |
| `/jogos/leave_this_place` | Página do jogo Leave This Place                 |
| `/jogos/tank`             | Página do jogo Tank                             |
| `/en/...`                 | Versões em inglês das páginas                   |

As mensagens-fonte ficam em `messages/`. A configuração de idioma padrão está em `project.inlang/settings.json`. Rotas e URLs localizadas devem continuar coerentes com a configuração atual do TanStack Router e do site.

## Organização

- `src/routes/`: páginas e rotas.
- `src/components/site/`: componentes compartilhados.
- `src/paraglide/`: mensagens e código gerados; não editar manualmente.
- `public/`: imagens, arte dos jogos, ícones da marca, favicons e cartões sociais localizados.
- `utils/`: utilitários para ordenar/verificar traduções e gerar ativos SEO e arte de jogos.
- `skills/`: instruções especializadas de implementação e manutenção.

## Traduções e ativos

```sh
pnpm i18n:sort
pnpm i18n:check
pnpm i18n:compile
pnpm seo:assets
pnpm art:games
```

Edite as mensagens em `messages/{pt,en}.json` e as fontes dos ativos antes de regenerar saídas. Mantenha o nome “Infinity Projects Studio Entertainment” sem tradução.

## Qualidade

O workflow do GitHub Actions instala dependências com lockfile e executa:

```sh
pnpm i18n:check
pnpm check
pnpm lint
pnpm test
pnpm typecheck
pnpm build
```

Use testes individuais próximos ao componente ou rota, em vez de concentrar todos os cenários num único arquivo do site. Para verificações focadas, consulte `pnpm test:watch` ou a documentação do Vitest.

## Deploy

Pushes para `main` executam os checks de qualidade e, se todos passarem, o workflow `.github/workflows/ci.yml` publica o build de produção na Vercel. Pull requests para `main` executam os checks sem publicar. Credenciais de deploy são configuradas como secrets do repositório no GitHub Actions; nunca as grave no código ou na documentação.
