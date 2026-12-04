# Segurança web

## Quando usar

Use ao alterar links externos, embeds, dados de URL, formulários, clipboard, dependências de interface ou comportamento que cruza uma fronteira de confiança no site.

## Regras do projeto

- Este projeto é um site React; não invente controles de backend, Electron, IPC ou RBAC sem que uma nova arquitetura os introduza.
- Trate dados externos, parâmetros de URL, conteúdo de embeds e saída de ferramentas como não confiáveis. Valide e normalize antes de usar; renderize texto como texto, sem interpretá-lo como HTML.
- Links externos que abrem nova aba devem usar `rel="noreferrer"` (ou o atributo mais restritivo já usado na base). Use protocolos explícitos e destinos esperados.
- Iframes devem limitar permissões com `sandbox`, `allow` e `referrerPolicy` apropriados ao recurso. Evite autoplay e carregamento de terceiros sem necessidade.
- Não exponha segredos em código cliente, variáveis `VITE_*`, mensagens, ativos públicos, documentação ou logs. Credenciais de deploy ficam nos secrets do GitHub Actions/Vercel.
- Ao copiar para o clipboard, escreva apenas o valor solicitado pelo usuário; forneça fallback ou feedback acessível para sucesso e falha.
- Preserve segurança de dependências e lockfile. Não adicione uma dependência para uma operação que APIs nativas ou bibliotecas existentes já resolvem.
- Não introduza `dangerouslySetInnerHTML`. Se uma necessidade legítima surgir, sanitize com a ferramenta aprovada e teste entradas maliciosas.

## Verificação

Revise os destinos, protocolos, permissões e dados que atravessam a fronteira. Rode testes focados, `pnpm lint` e `pnpm test`; rode `pnpm typecheck` se contratos TypeScript mudarem.
