# Mapa do site BKOS (bkos.com.br)

Atualizado em 17/12/2026. Jekyll no GitHub Pages. Todas as páginas usam `_layouts/default.html` (um único topo e um único rodapé).

## Onde fica cada coisa

| Parte | Arquivo no repositório | Observação |
|---|---|---|
| Topo (menu, Buscar, Entrar, Catálogo, WhatsApp) | `_layouts/default.html` linhas 32-37 | Botão verde flutuante do WhatsApp: linha 47. Rodapé: linhas 40-45 |
| Estilo geral | `assets/site.css` | Chamado com `?v=`; trocar o número ao mudar o CSS |
| Home | `index.html` | Ordem hoje: 14 anos (`.hero`, l.5) → portas (l.21) → banner rotativo (`.bnr-sec`, l.27) → Como nasceu a BKOS (`#historia`, l.39) → Informação técnica (`#aprender`, l.51) → Notícias (l.60) → Contato (`#contato`, l.107) |
| Banner rotativo | `index.html` l.27-37 + `assets/bnr.js` | |
| Entrar (tela de escolha) | `entrar/index.html` | |
| Cadastro | `cadastro/index.html` | |
| Área profissional (login por código no e-mail) | `catalogo/pro.js` | |
| Conversa (lead leve) | `conversa/index.html` | |
| Novidades (newsletter) | `_includes/novidades.html` + `novidades/index.html` | Caixa já incluída em blog, notícias e posts |
| Blog | `blog/index.html` (lista) + `_layouts/post.html` + `_posts/*.html` | |
| Notícias | `noticias.html` | |
| Suplementos (lançamento Alkymia, in & out, horário, custo por dia) | `suplementos/index.html` | Escrita à mão (21/12/2026). Fichas dos 4 produtos vêm do gerador (`SUPL_USO` em `complementos.py`) |
| Famílias | `familias/index.html` | GERADO |
| Catálogo | `catalogo/index.html` + `catalogo/catalogo.css` | Cards montados em JS dentro do index |
| Carrinho | `catalogo/carrinho.js` | Gaveta no canto |
| Compartilhar (copiar link) | `catalogo/copiar.js` | |
| Página do produto | `catalogo/p/<código>/index.html` (154 páginas) | GERADO |
| Dados dos produtos | `catalogo/produtos.js` | GERADO |
| Famílias (fonte única) | `catalogo/familias.js` | GERADO |
| Necessidades e composição (sinônimos) | `catalogo/busca.js` | GERADO |
| Busca do site (lupa) | `assets/busca-site.js` + `busca.json` (Jekyll) | Usa também `catalogo/busca.js` e `produtos.js` |
| Finalizar compra | `finalizar/index.html` | |
| Aromaterapia | `aromaterapia/index.html`, `aroma.js`, `aroma.css` | GERADO |

## Geradores (fora do repositório)

Ficam na pasta do projeto, em `/mnt/project-files/site/`. Arquivo marcado GERADO se muda no gerador e depois roda de novo.

- `catalogo/fonte/gerar.py`: páginas de produto (botões na l.~210).
- `catalogo/fonte/familias.py`: `familias/index.html` e `catalogo/familias.js`.
- `catalogo/fonte/busca.py`: `catalogo/busca.js`.
- `catalogo/fonte/dados.py`, `produtos.json`: dados dos produtos.
- `aromaterapia/pagina.py`: página de aromaterapia.

## Motores (Google Apps Script, colados à mão pelo Bruno)

- `cadastro/motor-cadastro.gs`: cadastro, pedido, lead, aviso por e-mail com Aprovar/Recusar.
- `area-profissional/tabela-profissional.gs`: preços e materiais da área profissional.
- Toda mudança de motor: arquivar a versão anterior em `arquivo/` e testar o aviso por e-mail.
