<script lang="ts">
	import { browser } from '$app/environment';
	import { handleQuoteCurrencyChange, handleBaseCurrencyChange } from '$lib/utils/url';

	import AdBanner, { hasActiveAd } from '$lib/components/banners/AdBanner.svelte';
	import ExchangeFilter from '$lib/components/ExchangeFilter.svelte';
	import Notice from '$lib/components/Notice.svelte';
	import ExchangeRateText from '$lib/components/ExchangeRateText.svelte';
	import MainFaq from '$lib/components/MainFAQ.svelte';
	import Highlights from '$lib/components/Highlights.svelte';
	import ExchangeRates from '$lib/components/ExchangeRates.svelte';
	import RatesEmptyGhost from '$lib/components/RatesEmptyGhost.svelte';
	import { defaultCurrencyStore } from '$lib/stores/defaultCurrency';
	import { marketContent } from '$lib/content/markets';

	export let data;

	const ENABLE_CATEGORIES_FOR = data.ENABLE_CATEGORIES_FOR;

	/* -----------------------------
	 * Derived data (single source of truth)
	 * ----------------------------- */
	$: pair = data.pair ?? {};
	$: base = data.base;
	$: quote = data.quote;
	$: rates = data.rates ?? [];
	$: providers = data.providers ?? {};
	$: highlights = data.highlights ?? [];

	// Copy written for the visitor's market, and its main providers (the region's
	// index contributors, as the footer lists them).
	$: market = marketContent(quote);
	$: providerNames = (data.footer?.providers ?? []).map((p) => p.name);

	const currencySymbols = data.currencySymbols as any;
	const currencies = data.mergedCurrencies;

	$: baseSymbol = currencySymbols[base] ?? base;
	$: quoteSymbol = currencySymbols[quote] ?? quote;

	/* -----------------------------
	 * Sorting (reactive)
	 * ----------------------------- */
	$: sortedRates = (() => {
		if (!rates.length) return [];

		const nonZero = rates.filter((r: any) => r.price_buy > 0);
		const zero = rates.filter((r: any) => r.price_buy <= 0);

		nonZero.sort((a: any, b: any) => a.price_buy - b.price_buy);
		zero.sort((a: any, b: any) => b.price_sell - a.price_sell);

		return [...nonZero, ...zero];
	})();

	/* -----------------------------
	 * Search filtering (reactive)
	 * ----------------------------- */
	let searchTerm = '';

	$: filteredRates = !searchTerm
		? sortedRates
		: sortedRates.filter((rate: any) => {
				const provider = providers[rate.changer_code];
				return provider?.name?.toLowerCase().includes(searchTerm.toLowerCase());
			});

	const handleSearch = (e: Event) => {
		searchTerm = (e.target as HTMLInputElement).value.trim();
	};

	defaultCurrencyStore.subscribe((value) => {
		if (!browser) return;
		if (!quote) return;
		if (value === quote) return;
		console.log('Default currency changed:', value);
		handleQuoteCurrencyChange(value);
	});
</script>

<svelte:head>
	<title>{market.title(currencies[base] || base, currencies[quote] || quote)} | Monierate</title>
	<meta
		name="description"
		content={market.metaDescription(providerNames)}
	/>
	<meta property="og:type" content="website" />
	<meta property="og:title" content="{currencies[base] || base} to {currencies[quote] || quote} exchange rates & converter | Monierate" />
	<meta
		property="og:description"
		content={market.ogDescription(providerNames)}
	/>
	<meta property="og:url" content="monierate.com" />
	<meta property="og:image" content="https://monierate.com/monierate-og-image.png" />
</svelte:head>

<!-- Partner banner -->
<div style="background: var(--page-bg);">
	<AdBanner name="home" bannerIndexes={data.bannerIndexes} isMobile={data.isMobile} />
</div>

<div class="container px-0 {hasActiveAd('home') ? '' : 'pt-8'}">
	{#if !data.isValidCurrency}
		<Notice>
			Looks like the currency you entered isn't valid. We've reset it to {base}.
		</Notice>
	{/if}

	<ExchangeRateText
		title={`Today ${currencies[base] || base} to ${currencies[quote] || quote} rates on exchanges`}
		data={{
			currencies: currencies,
			base: { name: base, symbol: baseSymbol },
			quote: { name: quote, symbol: quoteSymbol },
			rate: { now: pair?.price?.current, last: pair?.price_30d }
		}}
	/>

	<Highlights
		base={{ code: base, symbol: baseSymbol }}
		quote={{ code: quote, symbol: quoteSymbol }}
		{highlights}
		snapshot={data.snapshot}
		isMobile={data.isMobile}
		showHighlightsDefault={data.showHighlights}
	/>
</div>

<div class="container px-0 pb-0 mb-0">
	<ExchangeFilter
		onSearch={handleSearch}
		selectedCurrency={base}
		onChangeCurrency={handleBaseCurrencyChange}
		enableCategories={ENABLE_CATEGORIES_FOR.includes(quote)}
		quoteCurrency={quote}
		bases={data.quote_bases ?? []}
		links={data.neighbourPairs ?? []}
	/>
</div>

<main>
	{#if filteredRates.length > 0}
		<ExchangeRates
			data={{
				rates: filteredRates,
				providers,
				base,
				baseSymbol,
				quote,
				quoteSymbol
			}}
			bind:currentPage={data.page}
		/>
	{:else if rates.length === 0}
		<RatesEmptyGhost base={currencies[base] || base} quote={currencies[quote] || quote} />
	{:else}
		<div class="container text-center text-gray-600 dark:text-gray-300">
			<p>No exchange providers found</p>
		</div>
	{/if}

	<MainFaq {quote} {providerNames} />
</main>
