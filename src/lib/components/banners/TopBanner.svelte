<script lang="ts">
	import { onMount } from 'svelte';

	// The visitor's quote currency. A headline with `markets` only shows to
	// visitors on one of those currencies; one without shows to everyone.
	let { currency }: { currency?: string } = $props();

	type Headline = {
		link: string;
		brand: string;
		text: string;
		shortText: string;
		cta: string;
		disabled?: boolean;
		markets?: readonly string[];
		gradient: { base: string; from: string; via: string; to: string };
	};

	export const selectTopPartnerBanner = (sponsored_partners: any[]) => {
		const random_index = Math.floor(Math.random() * sponsored_partners.length);
		return sponsored_partners[random_index];
	};

	// Copy variants for the selected partner. Rotated per hour rather than picked
	// at random so the server and client render the same text (a random pick here
	// runs twice — once on SSR, once on hydration — and the two disagree).
	const messages = [
		{
			text: 'Swap Naira to USDT in seconds',
			shortText: 'Naira to USDT, in seconds'
		},
		{
			text: 'Fast, transparent FX between Naira and USDT',
			shortText: 'Fast Naira to USDT swaps'
		},
		{
			text: 'Trade Naira and USDT at rates you can see upfront',
			shortText: 'Upfront Naira/USDT rates'
		}
	];

	const selectMessage = (list: typeof messages) =>
		list[Math.floor(Date.now() / 3_600_000) % list.length];

	const sponsored_partners = [
		{
			link: 'https://app.hyperfx.finance/swap?utm_source=monierate&utm_medium=banner&utm_campaign=monierate',
			brand: 'HyperFX',
			cta: 'Start trading'
		}
	];
	const selected_partner_top = {
		...selectTopPartnerBanner(sponsored_partners),
		...selectMessage(messages)
	};

	// Every headline shares the one banner slot. The strip below stacks them and
	// slides up on an interval, so add an entry here to put it in the rotation.
	// `gradient` is the banner background while that headline is showing: `base`
	// is the flat fallback, the other three are the left/middle/right stops.
	// Set `disabled: true` to pull a headline out of the rotation.
	const allHeadlines: Headline[] = [
		{
			...selected_partner_top,
			disabled: true,
			gradient: {
				base: '#0A2A4D',
				from: '#041E38',
				via: '#0B4C8C',
				to: '#0080FF'
			}
		},
		{
			link: 'https://forms.gle/LD4mGzoNyTDA9AP78?utm_source=monierate&utm_medium=banner&utm_campaign=monierate',
			brand: 'HyperFX',
			text: 'Move Naira and USDT at scale for your business',
			shortText: 'FX at scale for businesses',
			cta: 'Get started',
			disabled: true,
			gradient: {
				base: '#0A2A4D',
				from: '#041E38',
				via: '#0B4C8C',
				to: '#0080FF'
			}
		},
		{
			link: 'https://defosit.com/?utm_source=monierate&utm_medium=banner&utm_campaign=defosit_launch',
			brand: 'Defosit',
			text: 'Direct to bank crypto deposits, paid into your own bank account',
			shortText: 'Crypto deposits direct to your bank',
			cta: 'Start now',
			gradient: {
				base: '#111111',
				from: '#050505',
				via: '#1C1C1C',
				to: '#4A4A4A'
			}
		},
		{
			link: 'https://usedivest.onelink.me/iccy/tdrrdxc0?ref=monierate&utm_source=monierate&utm_medium=referral',
			brand: 'Divest',
			text: 'Get competitive crypto exchange rates',
			shortText: 'Competitive crypto rates',
			cta: 'Download',
			gradient: {
				base: '#0E3B2A',
				from: '#0A2C20',
				via: '#12704A',
				to: '#22A868'
			}
		},
		{
			link: '/exchanges/senjaropay',
			brand: 'SenjaroPay',
			text: 'is now on Monierate',
			shortText: 'Now on Monierate',
			cta: 'View profile',
			gradient: {
				base: '#1F2A0E',
				from: '#141B08',
				via: '#4A6A1A',
				to: '#9CC43F'
			}
		},
		{
			link: '/exchanges/quickchain',
			brand: 'QuickChain',
			// Quotes USD/USDT/USDC-NGN only.
			markets: ['NGN'],
			text: 'is now on Monierate',
			shortText: 'Now on Monierate',
			cta: 'View profile',
			gradient: {
				base: '#311227',
				from: '#240E1D',
				via: '#921745',
				to: '#DD4E33'
			}
		},
		{
			link: '/exchanges/divest',
			brand: 'Divest',
			text: 'is now on Monierate',
			shortText: 'Now on Monierate',
			cta: 'View profile',
			gradient: {
				base: '#0E3B2A',
				from: '#0A2C20',
				via: '#12704A',
				to: '#22A868'
			}
		},
		{
			link: '/exchanges/numofx',
			brand: 'NumoFX',
			// Quotes off the USDC/cNGN book only.
			markets: ['NGN'],
			text: 'is now on Monierate',
			shortText: 'Now on Monierate',
			cta: 'View profile',
			gradient: {
				base: '#0F2E28',
				from: '#0A2019',
				via: '#12664F',
				to: '#1FCB8C'
			}
		}
	].filter((headline) => !headline.disabled);

	const headlines = $derived(
		allHeadlines.filter(
			(headline) =>
				!currency || !headline.markets || headline.markets.includes(currency.toUpperCase())
		)
	);

	const gradientStyle = (gradient: Headline['gradient']) =>
		`background-color: ${gradient.base}; background-image: linear-gradient(to right, ${gradient.from}, ${gradient.via}, ${gradient.to});`;

	const SLIDE_INTERVAL = 7000;

	// Starts at the first headline so SSR and hydration render the same row; the
	// interval only ever runs in the browser.
	let active = $state(0);

	// The list changes length when the visitor switches currency; keep the
	// active row inside it.
	$effect(() => {
		if (active >= headlines.length) active = 0;
	});

	onMount(() => {
		const timer = setInterval(() => {
			if (headlines.length < 2) return;
			active = (active + 1) % headlines.length;
		}, SLIDE_INTERVAL);

		return () => clearInterval(timer);
	});
</script>

<!-- <div id="top-banner" tabindex="-1" class="fixed top-0 mb-8 start-0 z-50 flex justify-between w-full p-4"> -->

<div
	id="top-banner"
	tabindex="-1"
	class="flex fixed top-0 mb-8 w-full z-50 isolate gap-x-6 overflow-hidden bg-[#0A2A4D] px-6 py-5 sm:px-3.5 sm:before:flex-1 whitespace-nowrap"
>
	<!-- One background per headline, stacked and cross-faded, so the banner
	     colour changes with the row instead of snapping when it slides. -->
	{#each headlines as headline, i (headline.link)}
		<div
			class="absolute inset-0 -z-10 transition-opacity duration-700 ease-in-out motion-reduce:transition-none"
			style="{gradientStyle(headline.gradient)} opacity: {i === active ? 1 : 0};"
			aria-hidden="true"
		></div>
	{/each}

	<div class="flex flex-wrap items-center gap-x-4 gap-y-2">
		<!-- One row tall, so only the active headline shows. h-7 clears the CTA
		     pill (py-1 + text-sm = 28px); anything shorter leaks the next row. -->
		<div class="h-7 overflow-hidden">
			<div
				class="transition-transform duration-700 ease-in-out motion-reduce:transition-none"
				style="transform: translateY(-{(active * 100) / headlines.length}%)"
			>
				{#each headlines as headline (headline.link)}
					<span
						class="flex h-7 items-center text-sm leading-6 text-gray-100"
						aria-hidden={headline !== headlines[active]}
					>
						<strong class="font-semibold hidden md:inline-block text-[#F68BFD]"
							>{headline.brand}</strong
						>
						<svg
							viewBox="0 0 2 2"
							class="mx-2 hidden md:inline h-0.5 w-0.5 fill-current"
							aria-hidden="true"><circle cx="1" cy="1" r="1" /></svg
						>
						<span class="hidden md:inline">{headline.text}</span>

						<svg
							viewBox="0 0 2 2"
							class="mx-2 hidden md:inline h-0.5 w-0.5 fill-current"
							aria-hidden="true"><circle cx="1" cy="1" r="1" /></svg
						>
						<a
							href={headline.link}
							tabindex={headline === headlines[active] ? 0 : -1}
							class="hidden md:inline-block rounded-full bg-white px-3.5 py-1 text-sm font-semibold text-[#0B0E12] shadow-sm hover:bg-gray-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
						>
							{headline.cta} <span aria-hidden="true">&rarr;</span>
						</a>
						<a
							href={headline.link}
							tabindex={headline === headlines[active] ? 0 : -1}
							class="inline-block md:hidden break-word font-semibold text-sm text-gray-100 dark:text-gray-100 hover:underline text-wrap"
						>
							{headline.brand}: {headline.shortText}
							<svg
								class="inline-block md:hidden w-3 h-3 ms-2 rtl:rotate-180"
								aria-hidden="true"
								xmlns="http://www.w3.org/2000/svg"
								fill="none"
								viewBox="0 0 14 10"
							>
								<path
									stroke="currentColor"
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M1 5h12m0 0L9 1m4 4L9 9"
								/>
							</svg>
						</a>
					</span>
				{/each}
			</div>
		</div>
	</div>
	<div class="flex flex-1 justify-end"></div>
</div>
