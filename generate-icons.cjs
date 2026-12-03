const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const publicFolder = path.join(__dirname, 'public');
const svgPath = path.join(publicFolder, 'mavoriq.svg');

async function generateIcons() {
  try {
    if (!fs.existsSync(svgPath)) {
      throw new Error('public/mavoriq.svg file nahi mili.');
    }

    const svg = fs
      .readFileSync(svgPath, 'utf8')
      .replace('<svg ', '<svg width="512" height="512" ');

    const icons = [
      { name: 'pwa-192x192.png', size: 192 },
      { name: 'pwa-512x512.png', size: 512 },
      { name: 'apple-touch-icon.png', size: 180 },
    ];

    for (const icon of icons) {
      await sharp(Buffer.from(svg))
        .resize(icon.size, icon.size)
        .png()
        .toFile(path.join(publicFolder, icon.name));

      console.log(`Created: ${icon.name}`);
    }

    console.log('\nAll MAVORIQ icons generated successfully.');
  } catch (error) {
    console.error('Icon generation failed:', error.message);
    process.exitCode = 1;
  }
}

generateIcons();