import { treaty } from '@elysia/eden';
import type { App } from '@repo/server';

export const api = treaty<App>('/api', {
	fetch: {
		credentials: 'include',
	},
});

export type EdenClient = typeof api;

// Re-export types from API for convenience
export type { App } from '@repo/server';
