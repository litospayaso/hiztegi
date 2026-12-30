const fs = require('node:fs');
const path = require('node:path');
const { execFileSync, spawnSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..');
const ANDROID_DIR = path.join(ROOT, 'android');
const RELEASES_DIR = path.join(ROOT, 'releases');
const BUILD_GRADLE = path.join(ANDROID_DIR, 'app', 'build.gradle');
const APK_SOURCE = path.join(ANDROID_DIR, 'app', 'build', 'outputs', 'apk', 'debug', 'app-debug.apk');

const fail = message => {
  console.error(`\x1b[31m[release]\x1b[0m ${message}`);
  process.exit(1);
};

const run = (command, args = [], options = {}) =>
  execFileSync(command, args, { stdio: 'inherit', ...options });

const versionCodeFromSemver = version => {
  const [major = 0, minor = 0, patch = 0] = version.split(/[-+]/)[0].split('.').map(Number);
  if (![major, minor, patch].every(Number.isFinite)) return 1;
  return major * 1000000 + minor * 1000 + patch;
};

const syncAndroidVersion = version => {
  const content = fs.readFileSync(BUILD_GRADLE, 'utf8');
  const versionCode = versionCodeFromSemver(version);
  const versionCodePattern = /versionCode\s*=?\s*\d+/;
  const versionNamePattern = /versionName\s*=?\s*"[^"]*"/;

  if (!versionCodePattern.test(content) || !versionNamePattern.test(content)) {
    fail(`No se encontraron versionCode/versionName en ${BUILD_GRADLE}.`);
  }

  const updated = content
    .replace(versionCodePattern, `versionCode ${versionCode}`)
    .replace(versionNamePattern, `versionName "${version}"`);

  fs.writeFileSync(BUILD_GRADLE, updated);
};

const findAndroidSdk = () => {
  const candidates = [
    process.env.ANDROID_HOME,
    process.env.ANDROID_SDK_ROOT,
    process.env.HOME && path.join(process.env.HOME, 'Android', 'Sdk'),
    process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'Android', 'Sdk'),
  ].filter(Boolean);

  return candidates.find(candidate => fs.existsSync(candidate)) || null;
};

const getJavaMajorVersion = javaHome => {
  const javaBin = path.join(javaHome, 'bin', process.platform === 'win32' ? 'java.exe' : 'java');
  try {
    const result = spawnSync(javaBin, ['-version'], { encoding: 'utf8' });
    const match = /version "(\d+)/.exec(result.stderr || result.stdout || '');
    return match ? Number(match[1]) : null;
  } catch {
    return null;
  }
};

const findJava21Home = () => {
  const candidates = [
    process.env.JAVA_21_HOME,
    process.env.HOME && path.join(process.env.HOME, '.local', 'jdk-21'),
    process.env.JAVA_HOME,
  ].filter(Boolean);

  if (process.platform !== 'win32') {
    try {
      const javaBin = execFileSync('which', ['java'], { encoding: 'utf8' }).trim();
      candidates.push(path.dirname(path.dirname(fs.realpathSync(javaBin))));
    } catch {}
  }

  return candidates.find(candidate => {
    if (!fs.existsSync(candidate)) return false;
    const major = getJavaMajorVersion(candidate);
    return major !== null && major >= 21;
  }) || null;
};

function buildApk() {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  const version = pkg.version;
  const apkName = `Hiztegi-release_${version}.apk`;

  const npx = process.platform === 'win32' ? 'npx.cmd' : 'npx';
  console.log('\x1b[32m[release]\x1b[0m Sincronizando Capacitor...');
  run(npx, ['cap', 'sync']);

  syncAndroidVersion(version);

  const env = { ...process.env };
  const sdkPath = findAndroidSdk();
  if (!sdkPath) {
    fail('No se encontró el SDK de Android. Define ANDROID_HOME o instálalo en ~/Android/Sdk.');
  }
  env.ANDROID_HOME = sdkPath;

  const javaHome = findJava21Home();
  if (!javaHome) {
    fail('No se encontró JDK 21 o superior. Instálalo en ~/.local/jdk-21 o define JAVA_21_HOME/JAVA_HOME.');
  }
  env.JAVA_HOME = javaHome;

  const gradlew = process.platform === 'win32' ? 'gradlew.bat' : './gradlew';
  if (process.platform !== 'win32') {
    fs.chmodSync(path.join(ANDROID_DIR, 'gradlew'), 0o755);
  }

  console.log(`\x1b[32m[release]\x1b[0m Compilando APK (${version}) con JDK en ${javaHome}...`);
  run(gradlew, ['assembleDebug'], { cwd: ANDROID_DIR, env });

  if (!fs.existsSync(APK_SOURCE)) {
    fail(`No se encontró el APK generado en ${APK_SOURCE}.`);
  }

  fs.mkdirSync(RELEASES_DIR, { recursive: true });
  const apkTarget = path.join(RELEASES_DIR, apkName);
  fs.copyFileSync(APK_SOURCE, apkTarget);
  console.log(`\x1b[32m[release]\x1b[0m APK guardado en ${apkTarget}`);
  return apkTarget;
}

module.exports = { buildApk };

if (require.main === module) {
  buildApk();
}
