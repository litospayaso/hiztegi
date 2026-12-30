const fs = require('node:fs');
const path = require('node:path');
const ghpages = require('gh-pages');
const { execFileSync } = require('node:child_process');
const { buildApk } = require('./apk-release');

const ROOT = path.resolve(__dirname, '..');
const RELEASES_DIR = path.join(ROOT, 'releases');
const DEPLOY_URL = 'https://litospayaso.github.io/hiztegi';
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const gh = 'gh';

const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const version = pkg.version;
const tagName = `v${version}`;

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();

const run = (command, args = [], options = {}) =>
  execFileSync(command, args, { stdio: 'inherit', ...options });

const publish = (dir, options) =>
  new Promise((resolve, reject) => {
    ghpages.publish(dir, options, err => (err ? reject(err) : resolve()));
  });

const fail = message => {
  console.error(`\x1b[31m[release]\x1b[0m ${message}`);
  process.exit(1);
};

const releaseNotes = () => {
  const changelogPath = path.join(ROOT, 'CHANGELOG.md');
  if (!fs.existsSync(changelogPath)) return `Release ${tagName}`;

  const changelog = fs.readFileSync(changelogPath, 'utf8');
  const header = `## ${version}`;
  const start = changelog.indexOf(header);
  if (start === -1) return `Release ${tagName}`;

  const rest = changelog.slice(start + header.length);
  const next = rest.search(/\n## \d+\.\d+\.\d+/);
  const body = (next === -1 ? rest : rest.slice(0, next)).trim();
  return body || `Release ${tagName}`;
};

const publishGithubRelease = () => {
  try {
    execFileSync(gh, ['--version'], { stdio: 'ignore' });
  } catch {
    fail('GitHub CLI (gh) no está instalado o no es accesible. Instálalo y ejecuta "gh auth login".');
  }

  const apks = fs.readdirSync(RELEASES_DIR)
    .filter(file => file.endsWith('.apk'))
    .sort()
    .map(file => path.join(RELEASES_DIR, file));

  if (apks.length === 0) {
    fail('No se encontraron APKs en releases/ para publicar.');
  }

  const notes = releaseNotes();
  let releaseExists = false;
  try {
    execFileSync(gh, ['release', 'view', tagName, '--json', 'tagName'], { stdio: 'ignore' });
    releaseExists = true;
  } catch {
    releaseExists = false;
  }

  if (releaseExists) {
    console.log(`\x1b[32m[release]\x1b[0m Actualizando GitHub release ${tagName} (${apks.length} APKs)...`);
    run(gh, ['release', 'upload', tagName, ...apks, '--clobber']);
    run(gh, ['release', 'edit', tagName, '--notes', notes]);
  } else {
    console.log(`\x1b[32m[release]\x1b[0m Creando GitHub release ${tagName} (${apks.length} APKs)...`);
    run(gh, ['release', 'create', tagName, ...apks, '--title', `Release ${tagName}`, '--notes', notes]);
  }

  const releaseUrl = execFileSync(
    gh,
    ['release', 'view', tagName, '--json', 'url', '--template', '{{.url}}'],
    { encoding: 'utf8' }
  ).trim();

  console.log(`\x1b[32m[release]\x1b[0m GitHub release: ${releaseUrl}`);
  return releaseUrl;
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

  buildApk();
  publishGithubRelease();

  console.log('*---------------------------------------------------------------------------*');
  console.log('|                                                                           |');
  console.log('|     ✨⭐', '\x1b[32m', 'released at: ', '\x1b[4m\x1b[36m', DEPLOY_URL, '\x1b[0m', '⭐✨         |');
  console.log('|     ✨⭐', '\x1b[32m', 'apk release: ', '\x1b[4m\x1b[36m', tagName, '\x1b[0m', '⭐✨              |');
  console.log('|                                                                           |');
  console.log('*---------------------------------------------------------------------------*');
}

release().catch(error => {
  fail(error.message || String(error));
});
