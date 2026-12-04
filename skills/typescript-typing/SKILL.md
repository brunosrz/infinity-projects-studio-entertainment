# Tipagem TypeScript

## Quando usar

Use ao alterar componentes, rotas, utilitários, configurações, testes ou contratos TypeScript.

## Regras do projeto

- Leia `tsconfig.json` e os tipos vizinhos antes de assumir opções do compilador. `pnpm typecheck` compila Paraglide e roda `tsc --noEmit`.
- O lint do projeto proíbe `any`; a regra de projeto também proíbe o tipo genérico `object`. Não introduza nenhum dos dois.
- Prefira tipos de domínio e estruturas explícitas. Use `unknown` em fronteiras sem contrato e faça narrowing antes de acessar ou converter valores.
- Use unions discriminadas para estados mutuamente exclusivos e `satisfies` para conferir objetos de configuração sem perder inferência.
- Defina tipos explícitos para APIs públicas, props reutilizadas e dados externos; prefira inferência quando o tipo já estiver claro e local.
- Não use `as` para ocultar incompatibilidade, nem `@ts-ignore`, `@ts-nocheck` ou não-null assertions sem uma invariante comprovável. Corrija o tipo na origem ou isole a conversão na fronteira apropriada.
- Mantenha as mensagens tipadas geradas pelo Paraglide. Edite os arquivos de origem em `messages/`, nunca `src/paraglide/` manualmente.
- Em testes React, tipifique helpers e fixtures com os tipos reais dos componentes; evite fixtures parciais com casts amplos.

## Verificação

```sh
pnpm typecheck
pnpm lint
```

Execute também os testes próximos ao código alterado com `pnpm test` ou o filtro apropriado do Vitest.
