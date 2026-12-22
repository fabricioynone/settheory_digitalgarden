# Teoria dos Conjuntos

Site estático para explorar um livro de teoria dos conjuntos por temas, capítulos e notas. Cada capítulo oferece um mapa temático e um roteiro linear. Dentro de uma nota, os links abrem painéis à direita, com rolagem vertical independente. Quando houver espaço, arraste a borda direita do painel ou use as setas com a alça em foco para ajustar a largura. A tecla `Home` restaura o mínimo.

Abra [`index.html`](index.html) no navegador. A leitura usa os arquivos locais e funciona sem instalar dependências.

## Estrutura do projeto

| Caminho | Conteúdo |
| --- | --- |
| [`index.html`](index.html) | Entrada do site e estrutura das páginas |
| [`assets/`](assets/) | Interface, navegação e estilos |
| [`content/catalog-topics.js`](content/catalog-topics.js) | Temas do índice e capítulos associados |
| [`content/chapter-map.js`](content/chapter-map.js) | Ramos e rótulos dos mapas dos capítulos |
| [`content/chapter2.js`](content/chapter2.js) | Notas de leitura condensadas do capítulo 2 |
| [`content/imported/`](content/imported/) | Catálogo, notas em MathML e figuras gerados a partir do LaTeX |
| [`scripts/import-book.cjs`](scripts/import-book.cjs) | Conversão das fontes do livro para o site |

## Editar o índice

Um novo tema entra em `content/catalog-topics.js` com um `id`, um `title` e uma lista `chapterIds`. A ordem dos temas nesse arquivo define a ordem no índice. O primeiro tema reúne os capítulos ainda sem associação.

## Atualizar a importação

Compile uma cópia das fontes do livro com o Makefile do repositório. A mesma versão das fontes deve fornecer `main.aux` e os PDFs das figuras. Na pasta do site, execute o comando abaixo com Pandoc e Poppler disponíveis no `PATH`.

```powershell
node scripts/import-book.cjs "<pasta com as fontes>" "<pasta com main.aux e figures>"
```

O script também aceita os caminhos dos executáveis `pandoc` e `pdftoppm`, nessa ordem, após as duas pastas. A importação atualiza `content/imported/`. Esses arquivos integram o site estático. Edite as notas condensadas diretamente em `content/chapter2.js`.

## Créditos e direitos do conteúdo

O conteúdo e a paleta de cores são baseados em *Teoria dos Conjuntos*, de Vinicius de Oliveira Rodrigues. A importação desta versão usa a cópia local `settheory-private`. [Repositório do livro](https://github.com/vo-rodrigues/settheory).

A licença das fontes usadas na importação exige autorização prévia, por escrito, do autor para publicar integralmente o texto ou distribuir a adaptação.
