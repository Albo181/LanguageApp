import { existsSync, copyFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

function run(cmd, args) {
  const result = spawnSync(cmd, args, { stdio: 'inherit', shell: process.platform === 'win32' });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

if (!existsSync('.env') && existsSync('.env.example')) {
  copyFileSync('.env.example', '.env');
  console.log('✅ Created .env from .env.example');
}

if (!existsSync('node_modules')) {
  console.log('📦 Installing dependencies...');
  run('npm', ['install']);
}

console.log('🗄️  Preparing database...');
run('npm', ['run', 'db:push']);
run('npm', ['run', 'seed']);

console.log('🚀 Starting app on http://localhost:3000 ...');
run('npm', ['run', 'dev']);
