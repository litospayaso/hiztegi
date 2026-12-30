const ghpages = require('gh-pages');
const { execFileSync } = require('node:child_process');

const DEPLOY_URL = 'https://litospayaso.github.io/hiztegi';
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();

const run = (command, args) => execFileSync(command, args, { stdio: 'inherit' });

const publish = (dir, options) =>
  new Promise((resolve, reject) => {
    ghpages.publish(dir, options, err => (err ? reject(err) : resolve()));
  });

const fail = message => {
  console.error(`\x1b[31m[release]\x1b[0m ${message}`);
  process.exit(1);
};

async function release() {
  const branch = git('branch', '--show-current');
  if (branch !== 'main') {
    fail(`Debes estar en la rama main (actual: ${branch || 'detached HEAD'}).`);
  }

  const dirty = git('status', '--porcelain', '--untracked-files=no');
  if (dirty) {
    fail('Hay cambios sin confirmar. Confirma o descarta los cambios antes de desplegar.');
  }

  git('fetch', 'origin', 'main');
  const localHead = git('rev-parse', 'HEAD');
  const remoteHead = git('rev-parse', 'origin/main');
  if (localHead !== remoteHead) {
    fail('main no coincide con origin/main. Actualiza la rama antes de desplegar.');
  }

  console.log(`\x1b[32m[release]\x1b[0m Construyendo main (${localHead.slice(0, 7)})...`);
  run(npm, ['run', 'build']);

  console.log('\x1b[32m[release]\x1b[0m Publicando ./gh-pages en la rama gh-pages...');
  await publish('gh-pages', {
    branch: 'gh-pages',
    message: `Deploy ${localHead.slice(0, 7)} from main`,
  });

  console.log('*---------------------------------------------------------------------------*');
  console.log('|                                                                           |');
  console.log('|     ✨⭐', '\x1b[32m', 'released at: ', '\x1b[4m\x1b[36m', DEPLOY_URL, '\x1b[0m', '⭐✨         |');
  console.log('|                                                                           |');
  console.log('*---------------------------------------------------------------------------*');
}

release().catch(error => {
  fail(error.message || String(error));
});
