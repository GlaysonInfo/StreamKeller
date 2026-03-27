ARQUIVOS PRONTOS PARA O STREAMKELLER

Este pacote contém:
- assets/js/data.js
- assets/js/app.js

O que eles fazem:
- ligam os posters e backdrops que foram gerados
- preenchem automaticamente a home e o catálogo
- aplicam filtros por gênero no catálogo
- trocam os caminhos das imagens automaticamente para index.html e pages/catalogo.html

COMO USAR

1) Copie a pasta assets/js deste pacote para dentro do seu projeto.
2) Mantenha as imagens em:
   assets/images/catalog/

3) Confirme estas referências no HTML:

No index.html:
<script src="assets/js/data.js" defer></script>
<script src="assets/js/app.js" defer></script>

No pages/catalogo.html:
<script src="../assets/js/data.js" defer></script>
<script src="../assets/js/app.js" defer></script>

4) Publique no GitHub novamente:
git add .
git commit -m "adiciona imagens reais ao catálogo"
git push
