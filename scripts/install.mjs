#!/usr/bin/env node
/**
 * Cross-platform installer for Agent Reach for Antigravity.
 *
 * Installs the native Antigravity plugin (SKILL.md, Chinese backup, references,
 * helper script, rules, logo, templates, and MIT attribution files) into:
 *   ~/.gemini/config/plugins/agent-reach-antigravity
 *
 * Optional flags:
 *   --target <dir>   Custom destination plugin directory
 *   --workspace      Install into ./.agents/plugins/agent-reach-antigravity
 *   --with-cli       Also install the official Agent Reach CLI via `uv` from
 *                    the official GitHub Release zip (NEVER PyPI) and run setup
 *   --dry-run        Print planned actions without writing files
 *   --force          Overwrite an existing target directory
 */
import { spawn } from 'node:child_process';
import { access, cp, mkdir, readdir, rm, stat } from 'node:fs/promises';
import { homedir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PLUGIN_DIR_NAME = 'agent-reach-antigravity';
const OFFICIAL_RELEASE_URL =
  'https://github.com/Panniantong/Agent-Reach/releases/latest/download/agent-reach.zip';
const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(SCRIPT_DIR, '..');

const ITEMS_TO_COPY = [
  'plugin.json',
  'README.md',
  'CREDITS.md',
  'LICENSE',
  'NOTICE',
  'mcp_config.json.example',
  'assets',
  'rules',
  'skills',
  'docs',
];

/**
 * Parse supported CLI arguments into an options object.
 * @param {string[]} argv Raw process arguments (excluding node and script path).
 * @returns {{ target: string, withCli: boolean, dryRun: boolean, force: boolean }}
 */
export function parseArgs(argv) {
  let target = path.join(homedir(), '.gemini', 'config', 'plugins', PLUGIN_DIR_NAME);
  let withCli = false;
  let dryRun = false;
  let force = false;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--workspace') {
      target = path.join(process.cwd(), '.agents', 'plugins', PLUGIN_DIR_NAME);
    } else if (arg === '--target' && argv[i + 1]) {
      target = path.resolve(argv[i + 1]);
      i += 1;
    } else if (arg === '--with-cli') {
      withCli = true;
    } else if (arg === '--dry-run') {
      dryRun = true;
    } else if (arg === '--force') {
      force = true;
    } else if (arg === '--help' || arg === '-h') {
      console.log('Usage: node scripts/install.mjs [--workspace] [--target <dir>] [--with-cli] [--force] [--dry-run]');
      process.exit(0);
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }

  return { target, withCli, dryRun, force };
}

/**
 * Check whether a filesystem path exists.
 * @param {string} targetPath Path to check.
 * @returns {Promise<boolean>}
 */
async function exists(targetPath) {
  try {
    await access(targetPath);
    return true;
  } catch {
    return false;
  }
}

/**
 * Run a command asynchronously and resolve with its exit code.
 * @param {string} command Executable name.
 * @param {string[]} args Command arguments.
 * @returns {Promise<number>}
 */
async function runCommand(command, args) {
  return await new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      stdio: 'inherit',
      shell: process.platform === 'win32',
    });
    child.on('error', reject);
    child.on('close', (code) => resolve(code ?? 1));
  });
}

/**
 * Execute plugin installation.
 * @returns {Promise<void>}
 */
async function main() {
  const options = parseArgs(process.argv.slice(2));
  console.log('\nAgent Reach for Antigravity Installer');
  console.log('Upstream credits: Neo Reid (@iamneopan / Panniantong) — https://github.com/Panniantong/Agent-Reach\n');
  console.log(`Source:      ${REPO_ROOT}`);
  console.log(`Destination: ${options.target}`);

  const targetExists = await exists(options.target);
  if (targetExists && !options.force) {
    const entries = await readdir(options.target);
    if (entries.length > 0 && !options.dryRun) {
      throw new Error(
        `Destination already exists and is not empty: ${options.target}\n` +
        'Re-run with --force to replace it.'
      );
    }
  }

  if (options.dryRun) {
    console.log('\n[dry-run] Would copy:');
    for (const item of ITEMS_TO_COPY) {
      console.log(`  - ${item}`);
    }
    if (options.withCli) {
      console.log(`[dry-run] Would run: uv tool install ${OFFICIAL_RELEASE_URL}`);
      console.log('[dry-run] Would run: agent-reach setup');
    }
    return;
  }

  if (targetExists && options.force) {
    await rm(options.target, { recursive: true, force: true });
  }
  await mkdir(options.target, { recursive: true });

  for (const item of ITEMS_TO_COPY) {
    const src = path.join(REPO_ROOT, item);
    if (!(await exists(src))) {
      throw new Error(`Missing expected package item: ${src}`);
    }
    const dst = path.join(options.target, item);
    const info = await stat(src);
    await cp(src, dst, { recursive: info.isDirectory(), force: true });
  }

  console.log(`\nInstalled Agent Reach plugin to: ${options.target}`);

  if (options.withCli) {
    console.log('\nInstalling official Agent Reach CLI via uv (NOT PyPI)...');
    const installCode = await runCommand('uv', ['tool', 'install', '--force', OFFICIAL_RELEASE_URL]);
    if (installCode !== 0) {
      throw new Error(`uv tool install exited with code ${installCode}. Ensure uv is installed and on PATH.`);
    }
    console.log('\nRunning agent-reach setup...');
    const setupCode = await runCommand('agent-reach', ['setup']);
    if (setupCode !== 0) {
      throw new Error(`agent-reach setup exited with code ${setupCode}. Try opening a new shell and running: uv tool update-shell && agent-reach setup`);
    }
  } else {
    console.log('\nNext step (to enable the live 14-channel CLI):');
    console.log(`  uv tool install ${OFFICIAL_RELEASE_URL}`);
    console.log('  agent-reach setup');
    console.log('  (WARNING: Do NOT run `pip install agent-reach` — PyPI has an unrelated package.)');
  }

  console.log('\nDone! The agent-reach skill is discovered automatically on the next Antigravity turn.');
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirectRun) {
  main().catch((error) => {
    console.error(`\nError: ${error instanceof Error ? error.message : String(error)}`);
    process.exit(1);
  });
}
