/**
 * The Monierate App, and every link the site uses to send people to it.
 *
 * It's on Google Play only for now. Every link goes through /app, which sends
 * Android phones straight to the listing and shows everyone else the download
 * page, so one URL works on the banner, the footer, social posts and a QR code.
 */

export const MONIERATE_APP_NAME = 'Monierate App';

const PLAY_LISTING = 'https://play.google.com/store/apps/details?id=com.monierate.app';

/** Where on the site a download started. Unknown values count as `site`. */
export type AppLinkSource = 'banner' | 'footer' | 'qr' | 'page' | 'site';

const SOURCES: readonly AppLinkSource[] = ['banner', 'footer', 'qr', 'page', 'site'];

export function appLinkSource(value: string | null | undefined): AppLinkSource {
	return SOURCES.includes(value as AppLinkSource) ? (value as AppLinkSource) : 'site';
}

/** The site's own link to the app, tagged with where it was clicked. */
export function monierateAppLink(source: AppLinkSource): string {
	return `/app?from=${source}`;
}

/**
 * The Play listing, with a referrer Play Console reports under acquisition
 * (UTM), so installs from each placement can be counted.
 */
export function monierateAppPlayUrl(source: AppLinkSource): string {
	const referrer = new URLSearchParams({
		utm_source: 'monierate_website',
		utm_medium: source,
		utm_campaign: 'monierate_app'
	}).toString();

	return `${PLAY_LISTING}&referrer=${encodeURIComponent(referrer)}`;
}

export type AppDevice = 'android' | 'ios' | 'desktop';

/** Recent iPads report a desktop Mac user agent; they get the desktop page, which is fine. */
export function appDevice(userAgent: string | null | undefined): AppDevice {
	const ua = userAgent || '';
	if (/Android/i.test(ua)) return 'android';
	if (/iPhone|iPad|iPod/i.test(ua)) return 'ios';
	return 'desktop';
}
