import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import currencySymbols from '$data/currency-symbols.json';
import currencies from '$data/currencies.json';
import { getAllChangers } from '$lib/services/changer.service';
import { getPair } from '$lib/services/pair.service';
import { getHighlights } from '$lib/services/highlight.service';
import { mapProvidersByCode } from '$lib/utils';
import { HIGHLIGHT_ROW, showableHighlightCount } from '$lib/utils/highlights';
import { buildSnapshot } from '$lib/server/marketSnapshot';
import { getMidRates } from '$lib/server/ticker';
import { NEIGHBOUR_PAIRS } from '$lib/constants/currency';

type CurrencyMap = Record<string, string>;

export const load: PageServerLoad = async ({ fetch, url, parent, cookies, depends }) => {
	try {
		/* -----------------------------
		 * Explicit param dependencies
		 * ----------------------------- */
		depends('params:page', 'params:base', 'params:quote');

		const pageParam = url.searchParams.get('page');
		const baseParam = url.searchParams.get('base');
		const quoteParam = url.searchParams.get('quote');

		/* -----------------------------
		 * Parent data
		 * ----------------------------- */
		const { VALID_CURRENCIES, defaultCurrency } = await parent();

		/* -----------------------------
		 * Normalize params
		 * ----------------------------- */
		const page = Number(pageParam ?? '1');

		const baseInput = (baseParam ?? 'USD').toUpperCase();
		const quoteInput = (quoteParam ?? defaultCurrency).toUpperCase();

		const isValidCurrency = (VALID_CURRENCIES as readonly string[]).includes(baseInput);
		const quote = quoteInput || defaultCurrency;
		let base = isValidCurrency ? baseInput : 'USD';

		const pairCode = `${base}${quote}`.toLowerCase();

		/* -----------------------------
		 * UI preferences
		 * ----------------------------- */
		const showHighlights = cookies.get('showHighlights') !== 'false';

		/* -----------------------------
		 * Fetch data
		 * ----------------------------- */
		let [providers, highlights, pair, neighbourPairs] = await Promise.all([
			getAllChangers(fetch),
			getHighlights(fetch, pairCode),
			getPair(fetch, pairCode),
			loadNeighbourPairs(fetch, quote)
		]);

		// Only fall back to another base when none was requested; an explicit base stays selected
		// and the page shows an empty state instead.
		if (!baseParam && (!pair || pair.changers.length === 0)) {
			for (const currency of testCurrencies) {
				const testPairCode = `${currency}${quote}`.toLowerCase();
				if (testPairCode) {
					pair = await getPair(fetch, testPairCode);
					if (pair && pair.changers.length > 0) {
						base = currency;
						break;
					}
				}
			}
		}

		if (!providers?.length) {
			throw error(500, {
				message: 'Unable to fetch platforms data, try again in a few minutes.'
			});
		}

		/* -----------------------------
		 * Providers & rates
		 * ----------------------------- */
		// base may have changed via the fallback above, so use the pair actually being shown
		const providersByCode = mapProvidersByCode(providers, [`${base}${quote}`.toLowerCase()]);

		const rates = pair?.changers ?? [];
		const filteredRates = rates.filter((rate: any) => rate.is_public === true && !!providersByCode[rate.changer_code]);

		// A market too thin to fill the highlight row gets a summary card in it
		// instead. Only then is the interbank rate fetched, so NGN pays nothing.
		const snapshot =
			showableHighlightCount(highlights) < HIGHLIGHT_ROW
				? buildSnapshot(pair, base, await getMidRates(fetch, quote.toUpperCase()).catch(() => null))
				: null;

		/* -----------------------------
		 * Currency maps
		 * ----------------------------- */
		const mergedCurrencies: CurrencyMap = {
			...currencies.coins,
			...currencies.fiat
		};

		return {
			page,
			base,
			quote,
			isValidCurrency,
			showHighlights,
			pair,
			highlights,
			snapshot,
			rates: filteredRates,
			providers: providersByCode,
			total: Object.keys(providersByCode).length,
			neighbourPairs,
			currencySymbols,
			mergedCurrencies,
		};
	} catch (err) {
		console.error('Page load error:', err);
		throw error(500, {
			message: 'Unable to display data, try again in a few minutes.'
		});
	}
};

const testCurrencies = ['USDT', 'USDC'];

/** Links to this market's NEIGHBOUR_PAIRS that have a public provider. A failed lookup just hides the link. */
async function loadNeighbourPairs(fetch: typeof globalThis.fetch, quote: string) {
	const links = await Promise.all(
		(NEIGHBOUR_PAIRS[quote.toUpperCase()] ?? []).map(async (p) => {
			const code = `${p.base}${p.quote}`.toLowerCase();
			const pair = await getPair(fetch, code).catch(() => null);
			const live = pair?.changers?.some((c: any) => c.is_public === true && c.is_active !== false);
			return live ? { label: `${p.base}/${p.quote}`, href: `/markets/${code}` } : null;
		})
	);
	return links.filter((link) => link !== null);
}
