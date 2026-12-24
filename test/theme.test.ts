import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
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

	it('ties the dark: variant to the data-theme opt-out', () => {
		expect(css).toContain(
			".dark\\:bg-surface:where(:root:not([data-theme='light']), :root:not([data-theme='light']) *"
		);
	});

	it('lets <html data-theme="light"> opt out of dark mode', () => {
		expect(css).toMatch(
			/:root:where\(:not\(\[data-theme='light'\]\)\) \{\s*color-scheme: light dark/
		);
		expect(css).toMatch(
			/prefers-color-scheme: dark\) \{\s*:root:where\(:not\(\[data-theme='light'\]\)\) \{\s*--color-ground/
		);
	});
});

const blocks = [
	...readFileSync('components.css', 'utf8').matchAll(/@utility ([a-z0-9-]+)/g)
].map((m) => m[1]);

describe('components.css', () => {
	it('defines the catalogue', () => {
		expect(blocks.length).toBeGreaterThan(60);
	});

	it.each(blocks)('emits building block .%s', (name) => {
		expect(css).toContain(`.${name} {`);
	});

	it.each([
		'.data-table',
		'.data-table-wrap',
		'.data-table-fit',
		'.dl-list',
		'.disclosure',
		'.steps'
	])('emits descendant block %s', (selector) => {
		expect(css).toContain(`${selector} {`);
	});

	it('drops col-optional columns in a narrow data-table-fit', () => {
		expect(css).toMatch(
			/\.data-table-fit \{[^}]*container: data-table-fit \/ inline-size/
		);
		expect(css).toMatch(
			/@container data-table-fit \(width < 56rem\)[\s\S]*?\.col-optional \{\s*display: none/
		);
	});

	it("sets badge in savvy's pill form: eyebrow size, medium, no tracking", () => {
		const badge = css.slice(
			css.indexOf('.badge {'),
			css.indexOf('}', css.indexOf('.badge {'))
		);
		expect(badge).toContain('font-size: var(--text-eyebrow)');
		expect(badge).toContain('font-weight: var(--font-weight-medium)');
		expect(badge).not.toContain('letter-spacing');
	});

	it('lets card-edge and title-action-danger set only custom properties', () => {
		const rule = (name: string) =>
			css.slice(
				css.indexOf(`.${name} {`),
				css.indexOf('}', css.indexOf(`.${name} {`))
			);
		expect(rule('card-edge')).toContain('--card-edge-width: 3px');
		expect(rule('card-edge')).not.toMatch(/\sborder/);
		expect(rule('title-action-danger')).toContain(
			'--title-action-bg: var(--color-danger-50)'
		);
		expect(rule('title-action-primary')).toContain(
			'--title-action-bg: var(--color-accent)'
		);
		expect(rule('title-action-danger')).not.toMatch(
			/\s(background-color|border-color|color):/
		);
	});

	it('marks a data-table row with data-warn without moving its cells', () => {
		expect(css).toMatch(
			/tr\[data-warn\] \{[\s\S]*?box-shadow: inset 3px 0 0 var\(--color-warning-400\)/
		);
	});

	it('gives heatmap cells a floor and an empty state', () => {
		expect(css).toContain('max(var(--heat, 0%), 15%)');
		expect(css).toMatch(
			/\.heatmap-cell \{[\s\S]*?&\[data-empty\] \{\s*background-color: var\(--color-border-soft\)/
		);
	});

	it('stacks progress segments and draws sparkline columns', () => {
		expect(css).toMatch(/\.progress \{[^}]*display: flex/);
		expect(css).toMatch(/\.sparkline \{[\s\S]*?align-items: flex-end/);
	});

	it('lets a toolbar size its title actions to the search field', () => {
		expect(css).toContain('height: var(--title-action-h, 42px)');
		expect(css).toMatch(/\.toolbar \{[^}]*--title-action-h: 2\.5rem/);
	});

	it('emits variant copies', () => {
		expect(css).toContain('.lg\\:card');
	});

	it('raises card and lets card-flat drop the shadow', () => {
		const rule = (name: string) =>
			css.slice(
				css.indexOf(`.${name} {`),
				css.indexOf('}', css.indexOf(`.${name} {`))
			);
		expect(rule('card')).toContain(
			'box-shadow: var(--card-shadow, var(--shadow-card))'
		);
		expect(rule('card-flat')).toContain('--card-shadow: none');
		expect(rule('card-flat')).not.toMatch(/\s(box-shadow|border):/);
	});

	it('keeps card modifiers from leaking into nested cards', () => {
		for (const prop of [
			'--card-border',
			'--card-border-width',
			'--card-shadow',
			'--card-edge-width',
			'--card-edge-color'
		]) {
			expect(css).toMatch(
				new RegExp(`@property ${prop} \\{[^}]*inherits: false`)
			);
		}
	});

	it('sets the card-grid column count through a custom property', () => {
		const narrow = css.slice(
			css.indexOf('.card-grid-narrow {'),
			css.indexOf('}', css.indexOf('.card-grid-narrow {'))
		);
		expect(narrow).toContain('--card-grid-cols: 2');
		expect(narrow).not.toMatch(/\sgrid-template-columns:/);
		expect(css).toContain('repeat(var(--card-grid-cols, 3), minmax(0, 1fr))');
		expect(narrow).toContain('grid-auto-flow: dense');
		expect(narrow).not.toContain('--card-wide-span');
		expect(css).toContain('--card-tall-span: 1');
		expect(css).toContain(
			'span var(--card-tall-span, 2) / span var(--card-tall-span, 2)'
		);
		expect(css).toContain(
			'span var(--card-wide-span, 2) / span var(--card-wide-span, 2)'
		);
		// card-wide-shrink gives up its second column in the narrow and the single grid
		for (const grid of ['card-grid-narrow', 'card-grid-single']) {
			expect(css).toMatch(
				new RegExp(`\\.${grid} \\{[^{}]*& > \\* \\{[^{}]*--card-shrink-span: 1`)
			);
		}
		expect(css).toMatch(
			/span var\(--card-shrink-span, 2\) \/ span\s+var\(--card-shrink-span, 2\)/
		);
	});

	it('drops the card shadow in dark mode', () => {
		expect(css).toMatch(/prefers-color-scheme: dark[\s\S]*--shadow-card: none/);
	});

	it('sizes buttons through custom properties, not competing utilities', () => {
		const xs = css.slice(
			css.indexOf('.btn-xs {'),
			css.indexOf('}', css.indexOf('.btn-xs {'))
		);
		expect(xs).toContain('--btn-px');
		expect(xs).not.toMatch(/\bpadding|font-size/);
	});

	it('draws a border only on btn-ghost', () => {
		const rule = (selector: string) =>
			css.slice(
				css.indexOf(`${selector} {`),
				css.indexOf('}', css.indexOf(`${selector} {`))
			);
		expect(css).toMatch(
			/\.btn \{[\s\S]*?border: var\(--btn-border-width, 0\) solid var\(--btn-border, transparent\);\n\s*\}/
		);
		expect(rule('.btn-ghost')).toContain('--btn-border-width: 1px');
		expect(rule('.btn-ghost')).toContain(
			'--btn-border: var(--color-border-field)'
		);
		expect(rule('.btn-ghost')).not.toMatch(/\sborder:/);
	});

	it('lifts the max-width of img from Preflight on thumb, not on thumb-lg', () => {
		const rule = (selector: string) =>
			css.slice(
				css.indexOf(`${selector} {`),
				css.indexOf('}', css.indexOf(`${selector} {`))
			);
		expect(rule('.thumb')).toContain('max-width: none');
		expect(rule('.thumb-lg')).toContain('--thumb-size');
		expect(rule('.thumb-lg')).not.toMatch(/\smax-width:/);
	});

	it('marks state with attributes', () => {
		expect(css).toContain('[aria-current="page"]');
		expect(css).toMatch(/aria-pressed="true"/);
		expect(css).toContain(':has(*:checked)');
	});
});

describe('components.css, blocks for sift', () => {
	const rule = (selector: string) =>
		css.slice(
			css.indexOf(`${selector} {`),
			css.indexOf('}', css.indexOf(`${selector} {`))
		);

	it('sizes bar-row columns through custom properties', () => {
		expect(rule('.bar-row')).toContain('var(--bar-row-label, 5rem)');
		expect(rule('.bar-row-wide')).toContain(
			'--bar-row-label: minmax(7rem, 10rem)'
		);
		expect(rule('.bar-row-wide')).not.toMatch(/\sgrid-template-columns:/);
		expect(rule('.bar-row-wide')).not.toContain('--bar-row-value');
	});

	it('pads and wraps data-table cells through custom properties', () => {
		expect(css).toContain('var(--data-table-px,');
		expect(css).toContain('white-space: var(--data-table-wrap, nowrap)');
		expect(rule('.data-table-wrap')).toContain('--data-table-wrap: normal');
	});

	it('turns the switch knob when the checkbox is checked', () => {
		expect(css).toMatch(/\.switch[\s\S]*?:checked[\s\S]*?::after/);
		expect(rule('.switch')).toContain('appearance: none');
	});

	it('turns the disclosure chevron and indents the body on a guide line', () => {
		expect(css).toMatch(
			/\.disclosure\[open\] > summary \{[\s\S]*?&::before \{\s*rotate: 90deg/
		);
		expect(css).toMatch(
			/\.disclosure > :not\(summary\) \{[\s\S]*?border-left-width: 1px/
		);
		expect(css).toContain('.disclosure[data-selected] > summary');
	});

	it('numbers the steps', () => {
		expect(css).toContain('counter-increment: step');
	});
});

describe('platform.css', () => {
	it.each([
		'liquid-glass-surface',
		'liquid-glass-card',
		'liquid-glass-menu',
		'liquid-glass-pill',
		'mobile-nav',
		'mobile-nav-floating',
		'mobile-nav-fab',
		'mobile-nav-fab-android',
		'main-with-mobile-nav',
		'main-with-mobile-nav-android',
		'main-with-mobile-nav-floating',
		'main-ios-top',
		'text-screen-title',
		'rounded-m3-lg',
		'rounded-inset',
		'bg-m3-secondary-container',
		'shadow-fab'
	])('emits .%s', (name) => {
		expect(css).toContain(`.${name} {`);
	});

	it('falls back to a plain surface without backdrop-filter', () => {
		expect(css).toMatch(
			/\.liquid-glass-surface \{[\s\S]*?@supports not \(backdrop-filter: blur\(1px\)\)/
		);
	});

	it('darkens glass and M3 surfaces in dark mode', () => {
		expect(css).toMatch(
			/prefers-color-scheme: dark[\s\S]*--color-glass-surface: rgba\(29, 26, 23/
		);
		expect(css).toMatch(
			/prefers-color-scheme: dark[\s\S]*--color-m3-card: #1d1a17/
		);
	});

	it('scopes the form skins to their wrapper', () => {
		expect(css).toContain('.m3-filled-form :is(input, select, textarea).input');
		expect(css).toContain('.ios-glass-form .btn');
	});
});

describe('base.css', () => {
	it('sets the ground and text on body', () => {
		const body = css.match(/\n\s*body \{([^}]*)\}/)?.[1] ?? '';
		expect(body).toContain('var(--color-ground)');
		expect(body).toContain('var(--color-text)');
	});

	it('keeps the scrollbar gutter stable', () => {
		const html = css.match(/\n\s*html \{([^}]*)\}/)?.[1] ?? '';
		expect(html).toContain('scrollbar-gutter: stable');
		expect(html).toContain('overflow-y: scroll');
		expect(html).toContain('-webkit-tap-highlight-color: transparent');
	});

	it("gives drop-down selects savvy's chevron, listboxes none", () => {
		expect(css).toMatch(
			/select:not\(\[multiple\], \[size\]:not\(\[size='1'\]\)\) \{[^}]*appearance: none/
		);
		expect(css).toContain("fill='%236b7280'");
		expect(css).toContain('background-position: right 0.5rem center');
		expect(css).toMatch(
			/prefers-color-scheme: dark[\s\S]*select[^{]*\{[^}]*fill='%23a39c90'/
		);
	});

	it("hides Edge's password reveal", () => {
		expect(css).toMatch(/::-ms-reveal \{\s*display: none/);
		expect(css).toMatch(/::-ms-clear \{\s*display: none/);
	});
});

describe('no external fonts', () => {
	const files = [
		'theme.css',
		'base.css',
		'components.css',
		'platform.css',
		...readdirSync('.storybook').map((f) => `.storybook/${f}`),
		...readdirSync('stories').map((f) => `stories/${f}`)
	];

	it.each(files)('%s loads no font from an external service', (file) => {
		const text = readFileSync(file, 'utf8');
		expect(text).not.toMatch(
			/fonts\.(googleapis|gstatic)\.com|use\.typekit|fonts\.bunny/
		);
		expect(text).not.toMatch(/https?:\/\/[^'")\s]+\.(woff2?|ttf|otf)/);
	});
});
