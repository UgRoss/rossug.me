export const initCopyCode = (block: HTMLElement) => {
	const button = block.querySelector('button');
	const label = block.querySelector('button .label');
	const code = block.querySelector('code');
	if (!button || !label || !code) return;

	button.addEventListener('click', () => {
		navigator.clipboard.writeText(code.textContent).then(
			() => {
				label.textContent = 'copied';
				setTimeout(() => {
					label.textContent = 'copy';
				}, 2000);
			},
			() => {
				// Clipboard access was refused, so the label stays as it is.
			},
		);
	});
};
