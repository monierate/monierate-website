import { describe, expect, it } from 'vitest';
import { quoteBases } from './quoteBases';

const pair = (code: string, providers = 1) => ({ code, changers: Array.from({ length: providers }, () => ({})) });

describe('quoteBases', () => {
	it('lists the bases with a pair for the quote, in tab order', () => {
		const pairs = [pair('gbpzar'), pair('usdzar'), pair('usdczar'), pair('usdtzar'), pair('eurzar')];
		expect(quoteBases(pairs, 'ZAR')).toEqual(['USDT', 'USD', 'USDC', 'EUR', 'GBP']);
	});

	it('tells USD/TZS from USDT/TZS, and lists KES/TZS', () => {
		expect(quoteBases([pair('usdtzs')], 'TZS')).toEqual(['USD']);
		expect(quoteBases([pair('kestzs'), pair('usdtzs'), pair('usdttzs')], 'TZS')).toEqual(['USDT', 'USD', 'KES']);
	});

	it('skips pairs without providers and other quotes', () => {
		expect(quoteBases([pair('usdtkes'), pair('btckes', 0), pair('btcngn')], 'KES')).toEqual(['USDT']);
	});
});
