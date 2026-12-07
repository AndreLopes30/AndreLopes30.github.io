# Portfólio de André Ferreira

Apresentação profissional de André Ferreira para recrutadores e equipes de engenharia. A página inicial reúne experiência em backend e integrações, contato pelo LinkedIn e quatro estudos de caso de projetos pessoais.

## Estrutura

- `index.html` contém a apresentação e os cards dos projetos.
- `projetos/*.html` contém os estudos de caso, diagramas e referências ao código.
- `assets/` contém o CSS compartilhado, o JavaScript vanilla, o favicon, as ilustrações SVG e a imagem social `social.png` de 1200 × 630 px.
- `404.html` oferece retorno à página inicial quando um endereço não existe.
- `sitemap.xml`, `robots.txt` e `.nojekyll` configuram a descoberta das páginas e a entrega dos arquivos estáticos.

## Execução local

Na raiz do projeto, com Python 3 instalado, execute:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Abra [a página inicial local](http://127.0.0.1:8000/). O navegador recebe HTML, CSS e JavaScript diretamente. As fontes são locais ao sistema. Para inspecionar a página de erro com esse servidor simples, abra `/404.html`.

## Conteúdo e traduções

O HTML entregue pelo servidor está em português. O arquivo `assets/app.js` contém as traduções de elementos com `data-i18n`. Os textos editoriais com `data-en` guardam a tradução no próprio elemento. Ao editar uma página, atualize também o título e a descrição em inglês. Idioma e tema são preferências locais do navegador.

Cada página tem uma única URL canônica. A troca de idioma ocorre nessa mesma URL. A indexação e a prévia social usam o conteúdo original em português.

Para adicionar um estudo, use a estrutura de uma página em `projetos/`, revise as evidências, inclua o card na página inicial e acrescente a URL ao sitemap. Atualize título, descrição, canônica, Open Graph e dados estruturados. Preserve os links para versões identificáveis do código. Quando houver um currículo autorizado, valide o PDF na pasta do site antes de acrescentar o link de download.

## Publicação planejada

O destino previsto é `https://andrelopes30.github.io/`, no repositório `AndreLopes30/AndreLopes30.github.io`. Quando a publicação for autorizada, coloque os arquivos na raiz da branch de publicação e selecione **Settings → Pages → Deploy from a branch**, a branch correspondente e a pasta **/(root)**. O site dispensa compilação. [Configuração de origem no GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

Após a publicação, confira a página inicial, os quatro estudos, o sitemap, o PNG social e a resposta HTTP 404 de uma rota inexistente. Se o domínio mudar, atualize as URLs absolutas no HTML, nos dados estruturados, no sitemap e em `robots.txt`.
