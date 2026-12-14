# Luana Bordados — vitrine digital

Site estático (sem banco de dados, login ou painel) feito com React, TypeScript, TanStack Start, Tailwind CSS v4 e Vite.

## Rodar localmente

Requer Node.js LTS, que já inclui o npm. Use `--legacy-peer-deps` na instalação para contornar uma falha do resolvedor do npm 11 com as dependências deste projeto. No PowerShell do Windows, use `npm.cmd` se o comando `npm` for bloqueado pela política de execução:

```powershell
npm.cmd install --legacy-peer-deps
npm.cmd run dev      # http://localhost:8080
npm.cmd run build    # versão de produção
npm.cmd test         # testes do catálogo, WhatsApp e links
```

O Vite é uma dependência local do projeto: a instalação o coloca em `node_modules`. Inicie o servidor com `npm.cmd run dev` na pasta do projeto; não é necessário instalar o Vite globalmente. Em outros terminais, use `npm install --legacy-peer-deps`, `npm run dev`, `npm run build` e `npm test`.

```bash
npm install --legacy-peer-deps
npm run dev      # http://localhost:8080
npm run build    # versão de produção
npm test         # testes do catálogo, WhatsApp e links
```

## Onde fica cada coisa

| O quê | Arquivo |
| --- | --- |
| Produtos, categorias, contatos (WhatsApp/Instagram) | `src/data/site.ts` |
| Fotos extras por produto | `src/data/new-photos.ts` |
| Códigos (LB-XXX-000), ocasiões, campos de personalização e mensagem do WhatsApp | `src/data/catalog-meta.ts` |
| Fotos | `public/images/...` |
| Vídeos | `public/videos/...` |
| Depoimentos reais (lista vazia = seção oculta) | `DEPOIMENTOS` em `src/components/site/Sections.tsx` |
| Mapa do site | `public/sitemap.xml` |

### Cadastrar um produto
1. Coloque as fotos em `public/images/produtos/` (prefira `.webp`, até ~1600 px, e uma miniatura `-mini.webp` com ~600 px).
2. Em `src/data/site.ts`, crie uma constante `const minhaFoto = { url: "/images/produtos/arquivo.webp" };`.
3. Acrescente o produto **no fim** da lista (o código LB-XXX-000 depende da ordem dentro da categoria) com `id` único, `nome`, `descricao`, `categoria`, `imagem`, `miniatura` e, se houver mais modelos, `fotos`.
4. Adicione `<url><loc>https://luana-bordados.lovable.app/?produto=SEU-ID</loc></url>` em `public/sitemap.xml` (o teste avisa se faltar).

### Adicionar vídeos
Coloque o `.mp4` em `public/videos/...` e uma capa em `public/images/...`. Inclua em `videos` do produto (`{ id, tipo: "video", src, miniatura, alt }`). Os vídeos nunca tocam sozinhos e aparecem também em “Bastidores”.

### Editar categorias
`CATEGORIAS` em `src/data/site.ts`. Não mude o `id` de uma categoria existente (só o nome exibido).

### Atualizar contatos
`WHATSAPP_NUMERO`, `WHATSAPP_EXIBICAO`, `INSTAGRAM_URL` e `INSTAGRAM_USUARIO` em `src/data/site.ts`.

### Publicar
Faça commit/push no GitHub e publique pelo Lovable (botão Publicar). Rode `npm test` antes.

## Recursos para o visitante
- Links individuais: `/?produto=ID&modelo=N` abrem direto o modelo.
- Favoritos e sacola de orçamento ficam só no navegador (localStorage); nenhuma informação pessoal é enviada a servidores.
- O WhatsApp abre com a mensagem pronta (wa.me) para a pessoa revisar e enviar.
