const fs = require('node:fs');
const path = require('node:path');

const allowedTargets = new Set(['build', 'dist', 'es', 'lib']);
const target = process.argv[2];

if (!allowedTargets.has(target)) {
    throw new Error(`Refusing to clean unsupported target: ${target || '<missing>'}`);
}

fs.rmSync(path.resolve(__dirname, '..', target), {
    force: true,
    recursive: true
});
