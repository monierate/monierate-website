import { describe, expect, it } from 'vitest';
import { parsePairCode } from './pairs';

describe('parsePairCode', () => {
	it('reads usdtzs as USD/TZS, not USDT/ZS', () => {
		expect(parsePairCode('usdtzs')).toEqual({ base: 'usd', quote: 'tzs' });
		expect(parsePairCode('USDTZS')).toEqual({ base: 'usd', quote: 'tzs' });
	});

	it.each([
		['usdttzs', 'usdt', 'tzs'],
		['kestzs', 'kes', 'tzs'],
		['usdtngn', 'usdt', 'ngn'],
		['usdngn', 'usd', 'ngn'],
		['usdckes', 'usdc', 'kes'],
		['usdtcngn', 'usdt', 'cngn'],
		['btczar', 'btc', 'zar'],
		['eurusdt', 'eur', 'usdt'],
		['usd-tzs', 'usd', 'tzs']
	])('splits %s', (code, base, quote) => {
		expect(parsePairCode(code)).toEqual({ base, quote });
	});
});
