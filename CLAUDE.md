# Receitas Fáceis (app do Tuga)

App web (PWA) de receitas pessoais, publicada em https://tugamatrix.github.io/receitas-faceis/ e instalada no iPhone e no iPad.
Este repositório é a versão oficial. O antigo artefacto do claude.ai deixou de ser atualizado.

## Estrutura
- `index.html`: o site inteiro. As receitas estão no array `R` do script (um objeto por receita: slug, name, accent, cat, tags, ingredientes, passos, `info` opcional).
- `img/foto/<slug>.jpg`: foto do cartão (cerca de 1000 px de largura, JPEG).
- `img/info/<slug>.jpg|webp`: infográfico opcional da receita.
- `sw.js`: funcionamento offline. `manifest.webmanifest` e `icons/`: instalação no ecrã principal.

## Adicionar receitas
1. Acrescentar a receita ao array `R` em `index.html`, sempre com o mesmo design de cartão.
2. Pôr a foto em `img/foto/<slug>.jpg` (usar a foto do ficheiro da receita; gerar com IA só se não houver).
3. Correr `python3 atualizar.py` (atualiza a lista offline e a versão, para os aparelhos receberem as novidades).
4. Commit e push para `main`. O GitHub Pages publica em 1 a 2 minutos.

Escrever sempre em português de Portugal.
