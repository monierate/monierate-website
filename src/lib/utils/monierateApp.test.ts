import { describe, expect, it } from 'vitest';
import { appDevice, appLinkSource, monierateAppLink, monierateAppPlayUrl } from './monierateApp';

describe('Monierate App links', () => {
	it('tags the site link with where it was clicked', () => {
		expect(monierateAppLink('banner')).toBe('/app?from=banner');
		expect(monierateAppLink('footer')).toBe('/app?from=footer');
	});

	it('keeps only known sources', () => {
		expect(appLinkSource('qr')).toBe('qr');
		expect(appLinkSource('footer')).toBe('footer');
		expect(appLinkSource(null)).toBe('site');
		expect(appLinkSource('<script>')).toBe('site');
	});

	it('sends Play a referrer it reports under UTM acquisition', () => {
		const url = new URL(monierateAppPlayUrl('banner'));

		expect(url.origin + url.pathname).toBe('https://play.google.com/store/apps/details');
		expect(url.searchParams.get('id')).toBe('com.monierate.app');
		expect(Object.fromEntries(new URLSearchParams(url.searchParams.get('referrer')!))).toEqual({
			utm_source: 'monierate_website',
			utm_medium: 'banner',
			utm_campaign: 'monierate_app'
		});
	});
});

describe('appDevice', () => {
	it('tells Android phones, iPhones and everything else apart', () => {
		expect(
			appDevice('Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/131 Mobile')
		).toBe('android');
		expect(
			appDevice(
				'Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 Mobile'
			)
		).toBe('ios');
		expect(appDevice('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15')).toBe(
			'desktop'
		);
		expect(appDevice(undefined)).toBe('desktop');
	});
});
