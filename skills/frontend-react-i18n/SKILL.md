# React, rotas e internacionalização

## Quando usar

Use ao alterar rotas, componentes, layout, formulários, navegação, textos de interface, metadados localizados ou comportamento responsivo.

## Regras do projeto

- Confira os componentes próximos em `src/components/site/` e as páginas em `src/routes/` antes de introduzir abstrações ou duplicar layout. Siga TanStack Start/Router e preserve SSR.
- Coloque conteúdo de interface em `messages/pt.json` e `messages/en.json`; use as funções geradas em `src/paraglide/`. Não edite os arquivos gerados manualmente.
- `pt` é o idioma base e `en` o secundário. Mantenha ambas as traduções sincronizadas e preserve o nome “Infinity Projects Studio Entertainment” e demais nomes próprios da marca.
- Use os caminhos e helpers de `src/components/site/site-config.ts` para navegação interna, links de idioma e rotas de jogos. As rotas atuais são `/`, `/about`, `/contact`, `/jogos/leave_this_place` e `/jogos/tank`.
- Use tokens e estilos existentes em vez de criar paletas divergentes. Preserve a fonte existente, fundos escuros, azuis da marca e elementos circulares discretos.
- Respeite as regras de layout registradas em `AGENTS.md`: heros internos com pelo menos `540px`, espaçamento vertical entre seções de no máximo `48px`, colunas e ordem editorial preservadas, e comportamento responsivo.
- Para movimento, respeite `prefers-reduced-motion`; para controles, ofereça nomes acessíveis, foco visível e operação por teclado.
- Mantenha componentes pequenos, props explícitas e estado local junto à funcionalidade. Evite estado global quando o problema for local.
- Verifique textos longos e acentos em português, além da versão inglesa. Teste o estado ativo da navbar e os caminhos de idioma se forem afetados.
- Ao alterar SEO, atualize metadados para cada locale, URLs canônicas e alternates de idioma, Open Graph/Twitter cards e sitemap quando aplicável. Preserve os ativos localizados e a geração em `utils/generate_seo_assets.py`.

## Verificação

Use testes individuais próximos ao componente/rota. Rode os checks pertinentes:

```sh
pnpm i18n:check
pnpm check
pnpm lint
pnpm test
pnpm typecheck
```

Rode `pnpm build` para mudanças de roteamento, SSR, metadados ou configuração de build. Não declare checks que não foram executados.
