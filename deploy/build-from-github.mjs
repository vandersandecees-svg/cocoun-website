// Bouwt de site uit de publieke GitHub-repo (laatste versie van main) en zet het resultaat in ./dist
import { execSync } from 'node:child_process';
import { cpSync, mkdirSync, rmSync } from 'node:fs';
const REF = process.env.COCOUN_REF || 'main';
const src = '/tmp/cocoun-src';
const run = (c, cwd) => execSync(c, { stdio: 'inherit', cwd });
rmSync(src, { recursive: true, force: true }); mkdirSync(src, { recursive: true });
run(`curl -fsSL -H 'Cache-Control: no-cache' https://codeload.github.com/vandersandecees-svg/cocoun-website/tar.gz/${REF} | tar xz --strip-components=1 -C ${src}`);
run('npm install --no-audit --no-fund', src);
run('npx astro build', src);
rmSync('dist', { recursive: true, force: true });
cpSync(`${src}/dist`, 'dist', { recursive: true });
