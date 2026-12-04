# Scripts Python de manutenção

## Quando usar

Use ao alterar scripts em `utils/`, atualmente responsáveis por ordenar/verificar traduções e gerar arte dos jogos e ativos SEO.

## Regras do projeto

- Leia o script e seus arquivos de entrada/saída antes de mudar o formato. Não presuma um framework de servidor, backend Python ou um gerenciador de ambiente que este repositório não configura.
- Anote parâmetros e retornos de funções, use `Path` para caminhos e separe leitura, transformação e escrita quando isso melhorar a clareza.
- Valide entradas e falhe com mensagens claras. Evite sobrescrever fontes: modifique somente os arquivos de saída pretendidos pelo gerador.
- Mantenha geração determinística para que o mesmo conteúdo gere o mesmo resultado. Preserve os dois idiomas (`pt` e `en`) e a ordem validada de mensagens.
- Não use `Any` como atalho para JSON. Modele os dados conhecidos com `TypedDict`, dataclasses ou tipos apropriados; para dados dinâmicos, tipifique e valide a fronteira antes de usá-los.
- Preserve caminhos relativos ao repositório e a execução pelos scripts pnpm existentes (`i18n:sort`, `i18n:check`, `seo:assets`, `art:games`).
- Inclua no diff os arquivos gerados apenas quando forem saídas intencionais do comando. Nunca edite `src/paraglide/` manualmente.

## Verificação

Use o comando pnpm da área modificada e confira o diff dos arquivos gerados:

```sh
pnpm i18n:check
pnpm seo:assets
pnpm art:games
```

Execute apenas os geradores relevantes; eles podem sobrescrever seus ativos de saída.
