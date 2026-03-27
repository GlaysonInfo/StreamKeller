const fs = require('fs');
const path = require('path');

const catalogManifestPath = path.join(__dirname, '..', 'catalog-manifest.json');
const mediaJsonPath = path.join(__dirname, '..', 'assets', 'data', 'media.json');
const catalogImagesBase = path.join(__dirname, '..', 'assets', 'images', 'catalog');

function slugify(title) {
  return title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

if (!fs.existsSync(catalogManifestPath)) {
  console.error('Arquivo catalog-manifest.json não encontrado:', catalogManifestPath);
  process.exit(1);
}

const catalog = JSON.parse(fs.readFileSync(catalogManifestPath, 'utf-8'));
const report = [];

catalog.forEach((item, index) => {
  const num = String(index + 1).padStart(2, '0');
  const baseName = `${num}-${slugify(item.title)}`;
  const srcPng = path.join(catalogImagesBase, `${baseName}.png`);
  const destJpg = path.join(catalogImagesBase, `${baseName}.jpg`);
  const destWebp = path.join(catalogImagesBase, `${baseName}.webp`);

  if (fs.existsSync(srcPng)) {
    // Copiar PNG para JPG (assumindo que é JPG, mas mantendo extensão)
    fs.copyFileSync(srcPng, destJpg);
    // Para WebP, assumimos conversão manual ou placeholder
    if (!fs.existsSync(destWebp)) {
      fs.copyFileSync(srcPng, destWebp); // Placeholder, substitua por conversão real
    }
    report.push(`copied ${srcPng} -> ${destJpg} and ${destWebp}`);
  } else {
    report.push(`Aviso: ${srcPng} não encontrado`);
  }

  // Atualizar item com caminhos
  item.posterWebp = `assets/images/catalog/${baseName}.webp`;
  item.posterJpg = `assets/images/catalog/${baseName}.jpg`;
  item.backdrop = `assets/images/catalog/${baseName}-backdrop.png`;
  item.year = item.year || 2026; // Adicionar se não existir
  item.rating = item.rating || "4.5"; // Adicionar se não existir
});

const out = JSON.stringify(catalog, null, 2);
fs.writeFileSync(mediaJsonPath, out, 'utf-8');

console.log('--- Relatório generate-images ---');
console.log('catalog-manifest.json:', catalogManifestPath);
console.log('media.json:', mediaJsonPath);
report.forEach((line) => console.log(line));

console.log('Concluído: media.json atualizado com dados do catalog-manifest.json e imagens copiadas.');
