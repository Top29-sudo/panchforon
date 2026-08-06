import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function removeWhiteBackground() {
  try {
    const inputPath = path.join(__dirname, 'public', 'logo.jpg');
    const outputPath = path.join(__dirname, 'public', 'logo-transparent.png');

    // 1. Read the image and get its dimensions
    const image = sharp(inputPath);
    const metadata = await image.metadata();

    if (!metadata.width || !metadata.height) {
        throw new Error("Could not read image dimensions.");
    }

    // 2. Extract raw pixel data (including an alpha channel)
    const rawData = await image
        .ensureAlpha()
        .raw()
        .toBuffer();

    // 3. Process the pixels: if a pixel is close to white, make it fully transparent
    // The buffer is an array of [R, G, B, A, R, G, B, A, ...]
    const tolerance = 240; // Pixels with R,G,B all > 240 will be considered "white"

    for (let i = 0; i < rawData.length; i += 4) {
        const r = rawData[i];
        const g = rawData[i + 1];
        const b = rawData[i + 2];
        
        // Check if the pixel is close to white
        if (r > tolerance && g > tolerance && b > tolerance) {
            rawData[i + 3] = 0; // Set alpha to 0 (transparent)
        }
    }

    // 4. Create a new image from the processed raw data and save as PNG
    await sharp(rawData, {
        raw: {
            width: metadata.width,
            height: metadata.height,
            channels: 4
        }
    })
    // Optional: trim the resulting image to remove excess transparent borders
    // .trim({ threshold: 0 }) 
    .png()
    .toFile(outputPath);

    console.log('Successfully created transparent PNG at:', outputPath);
  } catch (error) {
    console.error('Error processing image:', error);
  }
}

removeWhiteBackground();
