// scripts/optimize-images.js
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const imagesDir = path.join(process.cwd(), 'public/images');
const outputDir = path.join(imagesDir, 'optimized');

// Crear directorio de salida si no existe
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
  console.log('📁 Carpeta creada: /public/images/optimized');
}

// Extensiones de imagen soportadas
const extensions = ['.jpg', '.jpeg', '.png', '.webp'];

// Leer archivos de imagen
const files = fs.readdirSync(imagesDir).filter(file => {
  const ext = path.extname(file).toLowerCase();
  return extensions.includes(ext) && !file.includes('optimized');
});

if (files.length === 0) {
  console.log('⚠️ No se encontraron imágenes en /public/images/');
  process.exit(0);
}

console.log(`🖼️  Optimizando ${files.length} imágenes...\n`);

// Procesar cada imagen
files.forEach(async (file) => {
  const inputPath = path.join(imagesDir, file);
  const outputName = `${path.parse(file).name}.webp`;
  const outputPath = path.join(outputDir, outputName);
  
  try {
    await sharp(inputPath)
      .resize(1920, 1080, {
        fit: 'inside',
        withoutEnlargement: true
      })
      .webp({ 
        quality: 90,
        effort: 6 // Compresión más eficiente
      })
      .toFile(outputPath);
    
    // Obtener tamaños para mostrar
    const inputSize = (fs.statSync(inputPath).size / 1024).toFixed(2);
    const outputSize = (fs.statSync(outputPath).size / 1024).toFixed(2);
    const reduction = ((1 - outputSize/inputSize) * 100).toFixed(1);
    
    console.log(`✅ ${file.padEnd(20)} → ${outputName.padEnd(20)} ${outputSize}KB (${reduction}% más pequeño)`);
  } catch (error) {
    console.log(`❌ Error en ${file}:`, error.message);
  }
});

console.log('\n✨ Optimización completada!');
console.log(`📂 Las imágenes optimizadas están en: /public/images/optimized/`);