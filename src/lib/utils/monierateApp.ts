/**
 * The Monierate App, and every link the site uses to send people to it.
 *
 * It's on Google Play only for now. The badges on the site link straight to
 * the listing. /app is the link to share (social posts, the QR code): it sends
 * Android phones to the listing and shows everyone else the download page.
 */

export const MONIERATE_APP_NAME = 'Monierate App';

const PLAY_LISTING = 'https://play.google.com/store/apps/details?id=com.monierate.app';

/** Where on the site a download started. Unknown values count as `site`. */
export type AppLinkSource = 'banner' | 'footer' | 'qr' | 'page' | 'site';

const SOURCES: readonly AppLinkSource[] = ['banner', 'footer', 'qr', 'page', 'site'];

export function appLinkSource(value: string | null | undefined): AppLinkSource {
	return SOURCES.includes(value as AppLinkSource) ? (value as AppLinkSource) : 'site';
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
