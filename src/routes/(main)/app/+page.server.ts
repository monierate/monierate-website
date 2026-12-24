import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { appDevice, appLinkSource, monierateAppPlayUrl } from '$lib/utils/monierateApp';

// One link for the Monierate App: Android phones go straight to Google Play,
// everyone else gets the download page (badge, and a QR code on a computer).
export const load: PageServerLoad = ({ request, url }) => {
	const source = appLinkSource(url.searchParams.get('from'));
	const device = appDevice(request.headers.get('user-agent'));

	if (device === 'android') redirect(302, monierateAppPlayUrl(source));

	return {
		device,
		// The page's own badge: tagged with where the visitor came from, or `page`.
		source: source === 'site' ? ('page' as const) : source
	};
};
