import { config } from '@n8n/node-cli/eslint';

// Extend n8n's community-node ESLint config with a global ignore for files
// that are NOT part of the shipped node (`files: ["dist"]`): the TypeScript
// test harness (test/) and its build output (dist-test/), and the demo
// workflow JSON (examples/). These are dev-only and must not be held to the
// node's runtime lint rules (no-console / no-restricted-globals `process`),
// which otherwise fail `n8n-node lint` and block n8n Cloud verification.
export default [
	{ ignores: ['test/**', 'dist-test/**', 'examples/**', 'dist/**', 'node_modules/**'] },
	...(Array.isArray(config) ? config : [config]),
];
