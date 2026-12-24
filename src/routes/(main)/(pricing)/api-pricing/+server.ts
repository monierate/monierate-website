import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

// This page now lives at /api. Keep old links working.
export const GET: RequestHandler = ({ url }) => {
	throw redirect(301, `/api${url.search}`);
};
