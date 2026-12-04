# Testes React e regressão

## Quando usar

Use ao corrigir bugs, adicionar comportamento ou refatorar código com resultados observáveis.

## Fluxo

1. Identifique o comportamento visível e seus casos de borda antes de mudar a implementação.
2. Para bugs e recursos, escreva ou atualize o teste individual mais próximo do componente, rota ou utilitário afetado.
3. Reproduza a falha quando isso for prático; implemente a menor mudança que satisfaça o contrato.
4. Verifique comportamento observável, acessibilidade e transições relevantes; evite assertions sobre detalhes internos sem valor para o usuário.
5. Rode testes focados e checks relevantes. Não esconda falhas removendo assertions, criando skips ou reduzindo cobertura sem motivo.

## Padrões do projeto

- Ferramentas: Vitest, Testing Library, `user-event`, `jest-dom` e axe-core.
- Mantenha arquivos de teste individualizados próximos da implementação (`*.test.ts` ou `*.test.tsx`). Não crie `site.test.tsx` monolítico.
- Prefira consultas acessíveis por role e nome, e valide texto nos dois idiomas quando houver comportamento localizado.
- Em testes de navegação, cubra idioma ativo, rota atual e links de marca quando aplicável.
- Para layout/visual, teste contratos semânticos e de comportamento; não acople testes a coordenadas frágeis de pixels.
- Testes de legibilidade/acessibilidade devem verificar contraste ou axe quando apropriado e a existência de nomes acessíveis, foco e estados compreensíveis.
- Use mocks somente nas fronteiras externas e mantenha casos determinísticos. Limpe timers, listeners e estado entre casos.
- A suíte padrão é `pnpm test`; o modo interativo é `pnpm test:watch`. O Vitest aceita filtros de arquivo/expressão, por exemplo `pnpm test -- src/components/site/SiteHeader.test.tsx`.

## Relato

Informe comandos realmente executados. Diferencie falhas de aplicação, problemas ambientais e verificações que não foram rodadas.
