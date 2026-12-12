/// <reference types="vite/client" />
import type { Meta, StoryObj } from '@storybook/html-vite';
import theme from '../theme.css?raw';
import platform from '../platform.css?raw';

// The tokens of theme.css (and platform.css), read from the files at build
// time, so this page lists exactly what the package defines. Samples use
// var(--…), so they follow dark mode like the apps do.
export default {
	title: 'Foundations',
	parameters: { layout: 'padded' }
} satisfies Meta;

// first @theme block of a file: the defaults, not the dark overrides
const themeBlock = (css: string) => {
	const start = css.indexOf('@theme {');
	let depth = 0;
	for (let i = start; i < css.length; i++) {
		if (css[i] === '{') depth++;
		if (css[i] === '}' && --depth === 0) return css.slice(start, i);
	}
	return '';
};

const tokens = (prefix: string) => [
	...new Set(
		[themeBlock(theme), themeBlock(platform)].flatMap((css) =>
			[
				...css.matchAll(
					new RegExp(`--${prefix}-([a-z0-9-]+?)(?:--[a-z-]+)?:`, 'g')
				)
			].map((m) => m[1])
		)
	)
];

const sourceOf = (prefix: string, name: string) =>
	themeBlock(theme).includes(`--${prefix}-${name}:`)
		? 'theme.css'
		: 'platform.css';

const section = (title: string, note: string, body: string) => `
<section class="mb-12">
	<h2 class="card-heading mb-1">${title}</h2>
	<p class="card-lede mb-5">${note}</p>
	${body}
</section>`;

export const Colors: StoryObj = {
	render: () => {
		const names = tokens('color');
		const groups = new Map<string, string[]>();
		for (const n of names) {
			const g =
				n.match(
					/^(accent|danger|success|warning|purple|m3|glass|text|border|surface)/
				)?.[1] ?? 'base';
			groups.set(g, [...(groups.get(g) ?? []), n]);
		}
		return [...groups]
			.map(([group, list]) =>
				section(
					group,
					`${list.length} Tokens · bg-*, text-*, border-*`,
					`<div class="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">${list
						.map(
							(n) => `
					<div class="overflow-hidden rounded-lg border border-border bg-surface">
						<div class="h-14" style="background: var(--color-${n})"></div>
						<div class="px-3 py-2">
							<p class="truncate font-mono text-xs text-text">${n}</p>
							<p class="text-tag text-text-faint">${sourceOf('color', n)}</p>
						</div>
					</div>`
						)
						.join('')}</div>`
				)
			)
			.join('');
	}
};

export const Typography: StoryObj = {
	render: () =>
		section(
			'Schriftstufen',
			'text-* setzt Grösse, Zeilenhöhe, Gewicht und Laufweite der Stufe. Familien: font-sans (Instrument Sans), font-mono (IBM Plex Mono).',
			tokens('text')
				.map(
					(n) => `
		<div class="flex items-baseline gap-6 border-b border-border-soft py-3">
			<p class="w-40 shrink-0 font-mono text-xs text-text-subtle">text-${n}</p>
			<p class="min-w-0 truncate text-text" style="font-size: var(--text-${n}); line-height: var(--text-${n}--line-height, normal); font-weight: var(--text-${n}--font-weight, 400); letter-spacing: var(--text-${n}--letter-spacing, normal)">Karten, Gutscheine 1’284.50</p>
		</div>`
				)
				.join('') +
				`<div class="mt-6 flex flex-col gap-2">
			<p class="font-sans text-body text-text">font-sans · Instrument Sans</p>
			<p class="font-mono text-body text-text">font-mono · IBM Plex Mono 4006381333931</p>
		</div>`
		)
};

export const SpacingAndRadius: StoryObj = {
	name: 'Spacing and radius',
	render: () =>
		section(
			'Abstände',
			'Eigene Abstands-Tokens; sonst gilt die Tailwind-Skala (4px pro Schritt).',
			`<div class="flex flex-col gap-3">${tokens('spacing')
				.map(
					(n) => `
		<div class="flex items-center gap-4">
			<p class="w-40 shrink-0 font-mono text-xs text-text-subtle">spacing-${n}</p>
			<div class="h-4 rounded-xs bg-accent" style="width: var(--spacing-${n})"></div>
		</div>`
				)
				.join('')}</div>`
		) +
		section(
			'Radien',
			'rounded-* · Karten 13px (xl), Pills full',
			`<div class="flex flex-wrap gap-4">${tokens('radius')
				.map(
					(n) => `
		<div class="flex w-28 flex-col items-center gap-2">
			<div class="size-20 border-2 border-accent bg-accent-50" style="border-radius: var(--radius-${n})"></div>
			<p class="font-mono text-xs text-text-subtle">${n}</p>
		</div>`
				)
				.join('')}</div>`
		)
};

export const Shadows: StoryObj = {
	render: () =>
		section(
			'Schatten',
			'shadow-* · im dunklen Modus entfallen card, sm und accent, die Kante trägt die Karte.',
			`<div class="grid grid-cols-2 gap-8 sm:grid-cols-4">${tokens('shadow')
				.map(
					(n) => `
		<div class="flex flex-col items-center gap-3">
			<div class="h-20 w-full rounded-xl bg-surface" style="box-shadow: var(--shadow-${n})"></div>
			<p class="font-mono text-xs text-text-subtle">shadow-${n} · ${sourceOf('shadow', n)}</p>
		</div>`
				)
				.join('')}</div>`
		)
};
