import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';

/** What a content security policy knows a piece of inline code by. */
export const cspHash = (code: string) =>
	`sha256-${createHash('sha256').update(code).digest('base64')}` as const;

const bundle = async (name: string) => {
	const { outputFiles } = await build({
		bundle: true,
		entryPoints: [resolve('src/scripts/inline', `${name}.ts`)],
		format: 'iife',
		minify: true,
		target: 'es2022',
		write: false,
	});
	const code = (outputFiles[0]?.text ?? '').trim();
	return { code, hash: cspHash(code) };
};

const bundles = new Map<string, ReturnType<typeof bundle>>();

/**
 * Bundles a script from src/scripts/inline to put in the page itself, for work
 * that has to happen before the page is drawn. Astro's own scripts run after.
 * Pass the hash to Astro.csp, or the browser will refuse the script.
 */
export const inlineScript = (name: 'collage' | 'notes' | 'posts' | 'theme') => {
	const known = import.meta.env.DEV ? undefined : bundles.get(name);
	const script = known ?? bundle(name);
	bundles.set(name, script);
	return script;
};
