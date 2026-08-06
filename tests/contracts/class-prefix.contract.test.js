import fs from 'fs';
import path from 'path';

const repositoryRoot = path.resolve(__dirname, '../..');
const sourceRoots = [
    path.join(repositoryRoot, 'src'),
    path.join(repositoryRoot, 'overview/src')
];
const ignoredDirectories = new Set([
    '.git',
    'build',
    'coverage',
    'dist',
    'es',
    'lib',
    'node_modules',
    'overview-dist'
]);
const thisTestFile = path.resolve(__filename);
const textExtensions = new Set([
    '.cjs',
    '.css',
    '.html',
    '.js',
    '.json',
    '.jsx',
    '.less',
    '.md',
    '.sass',
    '.scss',
    '.ts',
    '.tsx',
    '.yaml',
    '.yml'
]);

function collectTextFiles(directory) {
    return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
        const absolutePath = path.join(directory, entry.name);
        if (entry.isDirectory()) {
            if (ignoredDirectories.has(entry.name)) {
                return [];
            }
            return collectTextFiles(absolutePath);
        }
        return absolutePath !== thisTestFile && textExtensions.has(path.extname(entry.name).toLowerCase())
            ? [absolutePath]
            : [];
    });
}

function findViolations(files, pattern) {
    return files.flatMap(filePath =>
        fs
            .readFileSync(filePath, 'utf8')
            .split(/\r?\n/)
            .map((line, index) => ({
                file: path.relative(repositoryRoot, filePath),
                line: index + 1,
                text: line.trim()
            }))
            .filter(result => pattern.test(result.text))
    );
}

describe('source identity contract', () => {
    const productionTextFiles = sourceRoots.flatMap(collectTextFiles);
    const repositoryTextFiles = collectTextFiles(repositoryRoot);

    it('does not reintroduce the legacy cc- class prefix', () => {
        const violations = findViolations(
            productionTextFiles,
            /\bcc-[a-z0-9_-]*/i
        );

        expect(violations).toEqual([]);
    });

    it('does not reintroduce former company names', () => {
        const violations = findViolations(
            repositoryTextFiles,
            /驰骛|Chiefclouds/i
        );

        expect(violations).toEqual([]);
    });
});
