import { execFileSync } from 'node:child_process';
import { describe, expect, it } from 'vitest';

// Builds test/input.css with the Tailwind CLI, the same way an app would.
const css = execFileSync('npx', ['tailwindcss', '-i', 'test/input.css'], {
	encoding: 'utf8'
});

describe('theme.css', () => {
	it.each([
		'.bg-ground',
		'.bg-accent',
		'.text-danger-800',
		'.rounded-2xl',
		'.p-tile',
		'.text-stat'
	])('emits utility %s', (selector) => {
		expect(css).toContain(selector);
	});

	it('keeps the light accent value', () => {
		expect(css).toContain('--color-accent-600: #2b808d');
	});

	it('overrides tokens for dark mode', () => {
		expect(css).toMatch(
			/prefers-color-scheme: dark[\s\S]*--color-ground: #141210/
		);
	});
});
