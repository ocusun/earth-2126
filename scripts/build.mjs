import { cp, lstat, mkdir, readdir, realpath, rm, writeFile } from 'node:fs/promises';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outputRoot = join(projectRoot, 'dist');
const entries = ['index.html', 'css', 'js', 'assets'];

async function rejectLinks(path) {
  const info = await lstat(path);
  if (info.isSymbolicLink()) throw new Error(`Symbolic links are not publishable: ${relative(projectRoot, path)}`);
  if (info.isDirectory()) {
    for (const entry of await readdir(path)) await rejectLinks(join(path, entry));
  }
}

try {
  // Validate all inputs before replacing the previous local build.
  for (const entry of entries) {
    const path = join(projectRoot, entry);
    const info = await lstat(path);
    if (entry === 'index.html' ? !info.isFile() : !info.isDirectory()) {
      throw new Error(`Expected ${entry === 'index.html' ? 'file' : 'directory'}: ${entry}`);
    }
    await rejectLinks(path);
  }
  const canonicalRoot = await realpath(projectRoot);
  try {
    const outputInfo = await lstat(outputRoot);
    if (outputInfo.isSymbolicLink() || await realpath(outputRoot) !== join(canonicalRoot, 'dist')) {
      throw new Error('Refusing to replace dist outside the project root.');
    }
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  if (resolve(outputRoot) !== resolve(projectRoot, 'dist')) throw new Error('Invalid output directory.');
  await rm(outputRoot, { recursive: true, force: true });
  await mkdir(outputRoot);
  for (const entry of entries) {
    await cp(join(projectRoot, entry), join(outputRoot, entry), { recursive: true });
  }
  await writeFile(join(outputRoot, '.nojekyll'), '');
  console.log('Built dist/: index.html, css/, js/, assets/, .nojekyll.');
  console.log('Planning documents, scripts and repository metadata are excluded.');
} catch (error) {
  console.error(`Build failed: ${error.message}`);
  process.exitCode = 1;
}
