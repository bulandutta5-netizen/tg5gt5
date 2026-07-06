import { defineConfig } from 'vite';
import { resolve } from 'path';
import { readdirSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const getHtmlInputs = () => {
  const inputs = {};
  const files = readdirSync(__dirname);
  
  files.forEach(file => {
    if (file.endsWith('.html') && file !== 'index.html') {
      const name = file.replace('.html', '');
      inputs[name] = resolve(__dirname, file);
    }
  });
  
  inputs['main'] = resolve(__dirname, 'index.html');
  return inputs;
};

export default defineConfig({
  root: './',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: getHtmlInputs()
    }
  }
});