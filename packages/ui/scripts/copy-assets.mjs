import { cpSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');

mkdirSync(resolve(root, 'dist'), { recursive: true });
cpSync(resolve(root, 'src', 'styles.css'), resolve(root, 'dist', 'styles.css'));

process.stdout.write('@bravesyntax/ui: copied styles.css to dist/\n');
