const assert = require('node:assert/strict');
const childProcess = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { parse } = require('@babel/parser');
const { JSDOM } = require('jsdom');

const projectRoot = path.resolve(__dirname, '..');
const packageJson = require(path.join(projectRoot, 'package.json'));
const npmCli = process.env.npm_execpath || 'npm';
const npmCache = fs.mkdtempSync(path.join(os.tmpdir(), 'xhm-ui-pack-cache-'));

let packOutput;
try {
    packOutput = childProcess.execFileSync(
        npmCli,
        [
            'pack',
            '--dry-run',
            '--json',
            '--ignore-scripts',
            '--loglevel=silent',
            '--cache',
            npmCache
        ],
        {
            cwd: projectRoot,
            encoding: 'utf8',
            env: {
                ...process.env,
                HUSKY: '0',
                HUSKY_SKIP_INSTALL: '1'
            }
        }
    );
} finally {
    fs.rmSync(npmCache, { force: true, recursive: true });
}

const jsonStart = packOutput.search(/\[\s*\{/);
assert.notEqual(jsonStart, -1, 'npm pack did not return JSON metadata');

const [packMetadata] = JSON.parse(packOutput.slice(jsonStart));
const packedFiles = packMetadata.files.map(file => file.path);
const packedFileSet = new Set(packedFiles);

[
    'package.json',
    packageJson.main,
    packageJson.module,
    packageJson.unpkg,
    'lib/assets/theme/default/index.css',
    'es/assets/theme/default/index.css'
].forEach(file => {
    assert.ok(packedFileSet.has(file), `required package file is missing: ${file}`);
});

const forbiddenFiles = packedFiles.filter(file =>
    /^(build|coverage|overview|scripts|src|tests)\//.test(file) ||
    /^dist\/overview-dist\//.test(file) ||
    /(^|\/)__tests__(\/|$)/.test(file) ||
    /\.(test|spec)\.[jt]sx?$/.test(file) ||
    /hooksVersion\.tsx$/.test(file)
);

assert.deepEqual(forbiddenFiles, [], `unexpected files in package: ${forbiddenFiles.join(', ')}`);

parse(fs.readFileSync(path.join(projectRoot, packageJson.module), 'utf8'), {
    sourceType: 'module'
});

const dom = new JSDOM('<!doctype html><html><body></body></html>', {
    pretendToBeVisual: true,
    url: 'http://localhost/'
});
Object.defineProperty(dom.window.document, 'all', {
    configurable: true,
    value: []
});

['document', 'HTMLElement', 'localStorage', 'navigator', 'Node', 'window'].forEach(key => {
    global[key] = dom.window[key];
});
global.self = dom.window;

const previousCssLoader = require.extensions['.css'];
require.extensions['.css'] = () => {};

const commonJsApi = require(path.join(projectRoot, packageJson.main));
const umdApi = require(path.join(projectRoot, packageJson.unpkg));

['Button', 'Utils', 'default'].forEach(exportName => {
    assert.ok(commonJsApi[exportName], `CommonJS export is missing: ${exportName}`);
    assert.ok(umdApi[exportName], `UMD export is missing: ${exportName}`);
});
assert.equal(commonJsApi.default.Button, commonJsApi.Button);
assert.equal(umdApi.default.Button, umdApi.Button);

if (previousCssLoader) {
    require.extensions['.css'] = previousCssLoader;
} else {
    delete require.extensions['.css'];
}
dom.window.close();

console.log(
    `Package smoke passed: ${packMetadata.entryCount} files; ESM, CommonJS and UMD entries verified.`
);

// Some legacy dependencies keep a MessagePort alive after import. All assertions have
// completed, so terminate the smoke process instead of delaying CI for that idle handle.
process.exit(0);
