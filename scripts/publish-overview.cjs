const childProcess = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const projectRoot = path.resolve(__dirname, '..');
const buildDirectory = path.join(projectRoot, 'dist', 'overview-dist');
const defaultTargetDirectory = path.resolve(projectRoot, '..', 'xhm-ui-overview');
const targetRepository = process.env.XHM_UI_OVERVIEW_REPOSITORY || 'WasXHM/xhm-ui-overview';
const deployToken = process.env.XHM_UI_OVERVIEW_DEPLOY_TOKEN;
const dryRun = process.argv.includes('--dry-run');

function runGit(args, options = {}) {
    return childProcess.execFileSync('git', args, {
        cwd: options.cwd || projectRoot,
        encoding: options.encoding,
        env: options.env || process.env,
        stdio: options.stdio || 'inherit'
    });
}

function readGit(args, cwd = projectRoot) {
    return runGit(args, {
        cwd,
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'pipe']
    }).trim();
}

function readGitOrFallback(args, fallback) {
    try {
        return readGit(args) || fallback;
    } catch (error) {
        return fallback;
    }
}

function repositoryFromRemote(remote) {
    const normalizedRemote = remote.trim().replace(/\.git$/, '');
    const match = normalizedRemote.match(/github\.com(?::|\/)([^/\s]+\/[^/\s]+)$/i);
    return match ? match[1] : null;
}

function resolveRemote() {
    if (deployToken) {
        return `https://github.com/${targetRepository}.git`;
    }

    const configuredTarget = process.env.XHM_UI_OVERVIEW_REPO;
    const targetDirectory = configuredTarget
        ? path.resolve(projectRoot, configuredTarget)
        : defaultTargetDirectory;

    if (!fs.existsSync(targetDirectory)) {
        throw new Error(
            `找不到目标仓库 ${targetDirectory}。请克隆 ${targetRepository}，` +
                '或设置 XHM_UI_OVERVIEW_REPO / XHM_UI_OVERVIEW_DEPLOY_TOKEN。'
        );
    }

    let remote;
    try {
        remote = readGit(['remote', 'get-url', 'origin'], targetDirectory);
    } catch (error) {
        throw new Error(`${targetDirectory} 不是带有 origin 的 Git 仓库。`);
    }

    const actualRepository = repositoryFromRemote(remote);
    if (!actualRepository || actualRepository.toLowerCase() !== targetRepository.toLowerCase()) {
        throw new Error(`拒绝发布到非预期仓库：${remote}。预期目标为 ${targetRepository}。`);
    }

    return remote;
}

function assertBuildOutput() {
    ['index.html', '404.html'].forEach(file => {
        const outputPath = path.join(buildDirectory, file);
        if (!fs.existsSync(outputPath)) {
            throw new Error(`缺少构建产物 ${outputPath}，请先执行 npm run build:overview。`);
        }
    });
}

function createAuthenticationEnvironment(temporaryDirectory) {
    if (!deployToken) {
        return process.env;
    }

    const askPassPath = path.join(temporaryDirectory, 'git-askpass.sh');
    fs.writeFileSync(
        askPassPath,
        [
            '#!/bin/sh',
            'case "$1" in',
            '  *Username*) printf "%s\\n" "x-access-token" ;;',
            '  *) printf "%s\\n" "$XHM_UI_OVERVIEW_DEPLOY_TOKEN" ;;',
            'esac',
            ''
        ].join('\n'),
        { mode: 0o700 }
    );

    return {
        ...process.env,
        GIT_ASKPASS: askPassPath,
        GIT_TERMINAL_PROMPT: '0'
    };
}

function main() {
    assertBuildOutput();
    const remote = resolveRemote();
    const temporaryDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'xhm-ui-overview-deploy-'));
    const publishDirectory = path.join(temporaryDirectory, 'site');

    try {
        fs.cpSync(buildDirectory, publishDirectory, { recursive: true });
        fs.writeFileSync(path.join(publishDirectory, '.nojekyll'), '');

        const sourceRevision = readGitOrFallback(['rev-parse', '--short', 'HEAD'], 'local');
        const hasLocalChanges = readGitOrFallback(['status', '--porcelain'], '') !== '';
        const revisionLabel = `${sourceRevision}${hasLocalChanges ? '-dirty' : ''}`;
        const authorName =
            process.env.GITHUB_ACTIONS === 'true'
                ? 'github-actions[bot]'
                : readGitOrFallback(['config', 'user.name'], 'XHM UI Deploy');
        const authorEmail =
            process.env.GITHUB_ACTIONS === 'true'
                ? '41898282+github-actions[bot]@users.noreply.github.com'
                : readGitOrFallback(
                      ['config', 'user.email'],
                      'xhm-ui-overview@users.noreply.github.com'
                  );

        runGit(['init', '--quiet'], { cwd: publishDirectory });
        runGit(['checkout', '--quiet', '-b', 'gh-pages'], { cwd: publishDirectory });
        runGit(['config', 'user.name', authorName], { cwd: publishDirectory });
        runGit(['config', 'user.email', authorEmail], { cwd: publishDirectory });
        runGit(['add', '--all'], { cwd: publishDirectory });
        runGit(['commit', '--quiet', '-m', `Deploy Overview from ${revisionLabel}`], {
            cwd: publishDirectory
        });

        if (dryRun) {
            console.log(
                `[overview deploy] Dry run passed: ${buildDirectory} -> ${targetRepository}:gh-pages`
            );
            return;
        }

        const gitEnvironment = createAuthenticationEnvironment(temporaryDirectory);
        runGit(['remote', 'add', 'origin', remote], { cwd: publishDirectory });
        runGit(['push', '--force', 'origin', 'HEAD:gh-pages'], {
            cwd: publishDirectory,
            env: gitEnvironment
        });
        console.log(
            `[overview deploy] Published ${revisionLabel} to https://wasxhm.github.io/xhm-ui-overview/`
        );
    } finally {
        fs.rmSync(temporaryDirectory, { force: true, recursive: true });
    }
}

try {
    main();
} catch (error) {
    console.error(`[overview deploy] ${error.message}`);
    process.exitCode = 1;
}
