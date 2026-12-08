import { spawn } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT_DIR = resolve(__dirname, '..');
const BACKEND_DIR = resolve(ROOT_DIR, 'backend');
const FRONTEND_DIR = resolve(ROOT_DIR, 'frontend');

const COLORS = {
  reset: '\x1b[0m',
  backend: '\x1b[36m',
  frontend: '\x1b[33m',
  error: '\x1b[31m',
};

const mode = process.argv[2] || 'dev';
const SUPPORTED_MODES = new Set(['dev', 'start', 'build', 'seed', 'install']);

if (!SUPPORTED_MODES.has(mode)) {
  console.error(
    `${COLORS.error}Unknown mode "${mode}". Supported: dev, start, build, seed, install${COLORS.reset}`,
  );
  process.exit(1);
}

function prefixStream(stream, label, color, target) {
  let buffer = '';
  stream.on('data', (chunk) => {
    buffer += chunk.toString();
    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop() ?? '';
    for (const line of lines) {
      target.write(`${color}[${label}]${COLORS.reset} ${line}\n`);
    }
  });
  stream.on('end', () => {
    if (buffer.length > 0) {
      target.write(`${color}[${label}]${COLORS.reset} ${buffer}\n`);
    }
  });
}

function killTree(child) {
  if (!child || child.pid == null || child.exitCode !== null || child.killed) {
    return Promise.resolve();
  }
  return new Promise((done) => {
    if (process.platform === 'win32') {
      const killer = spawn('taskkill', ['/pid', String(child.pid), '/T', '/F'], {
        stdio: 'ignore',
        windowsHide: true,
      });
      killer.on('close', () => done());
      killer.on('error', () => done());
    } else {
      try {
        child.kill('SIGTERM');
      } catch {
        // ignore if already exited
      }
      setTimeout(done, 400);
    }
  });
}

function runSequential(label, cwd, args) {
  return new Promise((resolvePromise, rejectPromise) => {
    const color = COLORS[label] || '';
    console.log(`${color}[${label}]${COLORS.reset} running: pnpm ${args.join(' ')}`);
    const child = spawn(`pnpm ${args.join(' ')}`, {
      cwd,
      shell: true,
      stdio: ['inherit', 'pipe', 'pipe'],
      env: process.env,
    });
    prefixStream(child.stdout, label, color, process.stdout);
    prefixStream(child.stderr, label, color, process.stderr);

    child.on('error', (err) => rejectPromise(err));
    child.on('close', (code) => {
      if (code === 0) {
        resolvePromise();
      } else {
        rejectPromise(new Error(`[${label}] exited with code ${code ?? 1}`));
      }
    });
  });
}

async function run() {
  if (mode === 'install') {
    await runSequential('backend', BACKEND_DIR, ['install']);
    await runSequential('frontend', FRONTEND_DIR, ['install']);
    return;
  }

  if (mode === 'build') {
    await runSequential('backend', BACKEND_DIR, ['build']);
    await runSequential('frontend', FRONTEND_DIR, ['build']);
    return;
  }

  if (mode === 'seed') {
    await runSequential('backend', BACKEND_DIR, ['seed']);
    return;
  }

  // Concurrent server mode: 'dev' or 'start'
  let shuttingDown = false;

  const backend = spawn(`pnpm ${mode}`, {
    cwd: BACKEND_DIR,
    shell: true,
    stdio: ['inherit', 'pipe', 'pipe'],
    env: process.env,
  });

  const frontend = spawn(`pnpm ${mode}`, {
    cwd: FRONTEND_DIR,
    shell: true,
    stdio: ['inherit', 'pipe', 'pipe'],
    env: process.env,
  });

  prefixStream(backend.stdout, 'backend', COLORS.backend, process.stdout);
  prefixStream(backend.stderr, 'backend', COLORS.backend, process.stderr);
  prefixStream(frontend.stdout, 'frontend', COLORS.frontend, process.stdout);
  prefixStream(frontend.stderr, 'frontend', COLORS.frontend, process.stderr);

  const shutdown = async (exitCode = 0) => {
    if (shuttingDown) return;
    shuttingDown = true;
    await Promise.all([killTree(backend), killTree(frontend)]);
    process.exit(exitCode);
  };

  process.on('SIGINT', () => void shutdown(0));
  process.on('SIGTERM', () => void shutdown(0));

  const onChildExit = (label) => (code, signal) => {
    if (shuttingDown) return;
    const status = code ?? (signal ? 1 : 0);
    if (status !== 0) {
      console.error(
        `${COLORS.error}[${label}] exited unexpectedly (code=${status}). Stopping all services...${COLORS.reset}`,
      );
      void shutdown(status);
    } else {
      console.log(`[${label}] stopped.`);
      void shutdown(0);
    }
  };

  backend.on('close', onChildExit('backend'));
  frontend.on('close', onChildExit('frontend'));
  backend.on('error', (err) => {
    console.error(`${COLORS.error}[backend] failed to start:${COLORS.reset}`, err);
    void shutdown(1);
  });
  frontend.on('error', (err) => {
    console.error(`${COLORS.error}[frontend] failed to start:${COLORS.reset}`, err);
    void shutdown(1);
  });
}

run().catch((err) => {
  console.error(`${COLORS.error}${err instanceof Error ? err.message : String(err)}${COLORS.reset}`);
  process.exit(1);
});
