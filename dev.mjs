import { spawn } from 'node:child_process';

const server = spawn(process.execPath, ['server/index.js'], { stdio: 'inherit' });
const client = spawn(process.execPath, ['node_modules/vite/bin/vite.js'], { stdio: 'inherit' });

const shutdown = () => {
  server.kill();
  client.kill();
  process.exit(0);
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

server.on('exit', (code) => {
  if (code !== 0 && code !== null) {
    client.kill();
    process.exit(code);
  }
});

client.on('exit', (code) => {
  if (code !== 0 && code !== null) {
    server.kill();
    process.exit(code);
  }
});
