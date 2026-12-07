// Builds the theme with the Tailwind CLI and checks that utilities and the dark override come out.
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';

const css = execFileSync('npx', ['tailwindcss', '-i', 'test/input.css'], { encoding: 'utf8' });

for (const needle of [
	'.bg-ground', '.bg-accent', '.text-danger-800', '.rounded-2xl', '.p-tile', '.text-stat',
	'--color-accent-600: #2b808d', 'prefers-color-scheme: dark', '--color-ground: #141210',
]) {
	assert.ok(css.includes(needle), `missing in build output: ${needle}`);
}
console.log('ok');
