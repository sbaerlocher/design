import type { Meta, StoryObj } from '@storybook/html-vite';

export default { title: 'Actions and forms' } satisfies Meta;

const tones = ['', 'btn-primary', 'btn-ghost', 'btn-danger'];
const sizes = ['', 'btn-sm', 'btn-xs'];

export const Buttons: StoryObj = {
	render: () => `
<div class="flex flex-col gap-4">
	${sizes
		.map(
			(size) => `
	<div class="flex flex-wrap items-center gap-3">
		${tones.map((tone) => `<button class="btn ${tone} ${size}">btn ${tone} ${size}</button>`).join('')}
		<button class="btn btn-primary ${size}" disabled>disabled</button>
	</div>`
		)
		.join('')}
	<div><button class="title-action">title-action</button></div>
</div>`
};

export const Fields: StoryObj = {
	render: () => `
<form class="card card-flat flex max-w-md flex-col gap-4">
	<div>
		<label class="label" for="name">label</label>
		<input class="input" id="name" placeholder="input" />
	</div>
	<div>
		<span class="label">readonly-field</span>
		<div class="readonly-field">user@example.com</div>
	</div>
	<div>
		<label class="label" for="sel">control (select)</label>
		<select class="input control" id="sel"><option>Option</option></select>
	</div>
	<label class="flex items-center justify-between">
		<span>switch</span>
		<input type="checkbox" class="switch" checked />
	</label>
	<label class="flex items-center justify-between">
		<span>switch disabled</span>
		<input type="checkbox" class="switch" disabled />
	</label>
</form>`
};

export const Toolbar: StoryObj = {
	render: () => `
<div class="toolbar">
	<label class="search-field">
		<span aria-hidden="true">⌕</span>
		<input class="search-input" placeholder="search-field / search-input" />
	</label>
	<button class="title-action">Filter</button>
</div>
<div class="mt-4 flex flex-wrap gap-2">
	<button class="chip" aria-pressed="false">chip</button>
	<button class="chip" aria-pressed="true">chip aria-pressed</button>
	<label class="chip"><input type="checkbox" checked />chip checked input</label>
</div>`
};
