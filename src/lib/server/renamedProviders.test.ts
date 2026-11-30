import { describe, expect, it } from 'vitest';
import { renamedProviderPath } from './renamedProviders';

describe('renamedProviderPath', () => {
	it.each([
		['/exchanges/senjaro', '/exchanges/senjaropay'],
		['/exchanges/Senjaro', '/exchanges/senjaropay'],
		['/exchanges/senjaro/', '/exchanges/senjaropay/'],
		['/converter/senjaro', '/converter/senjaropay'],
		['/markets/usdtzs/senjaro', '/markets/usdtzs/senjaropay'],
		['/markets/usdttzs/senjaro', '/markets/usdttzs/senjaropay'],
		['/markets/usdtzs/senjaro/insight', '/markets/usdtzs/senjaropay/insight'],
		['/markets/providers/senjaro', '/markets/providers/senjaropay']
	])('moves %s', (from, to) => {
		expect(renamedProviderPath(from)).toBe(to);
	});

	it.each([
		'/',
		'/exchanges',
		'/exchanges/senjaropay',
		'/converter/senjaropay',
		'/markets/usdtzs/senjaropay',
		'/markets/usdtzs',
		'/exchanges/nala',
		'/blog/senjaro',
		'/icons/svg/senjaro.svg'
	])('leaves %s alone', (path) => {
		expect(renamedProviderPath(path)).toBeNull();
	});
});
