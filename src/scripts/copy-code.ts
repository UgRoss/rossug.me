export const initCopyCode = (block: HTMLElement) => {
	const button = block.querySelector('button');
	const code = block.querySelector('code');
	if (!button || !code) return;

	button.addEventListener('click', () => {
		navigator.clipboard.writeText(code.textContent).then(
			() => {
				button.textContent = 'copied';
				setTimeout(() => {
					button.textContent = 'copy';
				}, 2000);
			},
			() => {
				// Clipboard access was refused, so the label stays as it is.
			},
		);
	});
};
