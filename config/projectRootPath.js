import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';

function findProjectRoot(startPath) {
  let currentDir = startPath;
  while (!fs.existsSync(path.join(currentDir, 'package.json'))) {
    const parentDir = path.dirname(currentDir);
    if (parentDir === currentDir) {
      throw new Error('package.json을 찾지 못했음.');
    }
    currentDir = parentDir;
  }
  return currentDir;
}

const __filename = fileURLToPath(import.meta.url);
const rootPath = path.dirname(__filename);

const projectRoot = findProjectRoot(rootPath);

export default projectRoot;