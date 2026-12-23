<script lang="ts">
	import { MONIERATE_APP_NAME } from '$lib/utils/monierateApp';
	import AndroidIcon from '$lib/components/monierate-app/AndroidIcon.svelte';

	let { data } = $props();

	const description =
		"Today's exchange rates from 90+ providers in Nigeria, Kenya, Ghana and South Africa, in your pocket. Get the Monierate App on Google Play.";

	const features = [
		'Buy and sell rates from banks, money transfer services, virtual cards and crypto platforms, side by side',
		'Highlights: the best buy, sell, sending, card and liquidity rates right now',
		'A currency converter at the parallel market rate',
		'Each provider’s 30-day high and low, price charts, KYC requirements and payment methods',
		'A home-screen widget with the top three rates'
	];
</script>

<svelte:head>
	<title>{MONIERATE_APP_NAME}: Exchange Rates on Android</title>
	<meta name="description" content={description} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content="{MONIERATE_APP_NAME}: Exchange Rates on Android" />
	<meta property="og:description" content={description} />
	<link rel="canonical" href="https://monierate.com/app" />
</svelte:head>

<section class="container mx-auto px-4 py-12 md:py-16">
	<div class="mx-auto max-w-3xl md:flex md:items-start md:gap-12">
		<div class="flex-1">
			<img
				src="/media/app/monierate-app-icon.png"
				alt=""
				width="72"
				height="72"
				class="h-16 w-16 rounded-2xl"
			/>
			<h1
				class="mt-5 text-3xl md:text-4xl font-bold"
				style="font-family: var(--font-head); color: var(--text-primary);"
			>
				{MONIERATE_APP_NAME}
			</h1>
			<p class="mt-3 text-base md:text-lg" style="color: var(--text-secondary);">
				Today's exchange rates from 90+ providers in Nigeria, Kenya, Ghana and South Africa, in your
				pocket.
			</p>

			{#if data.device === 'ios'}
				<p
					class="mt-5 flex items-start gap-2 rounded-lg px-3 py-2 text-sm"
					style="background: var(--card-bg); border: 1px solid var(--card-border); color: var(--text-primary);"
				>
					<AndroidIcon size={16} class="mt-0.5 shrink-0" />
					{MONIERATE_APP_NAME} is on Android for now. On your iPhone, keep using monierate.com.
				</p>
			{/if}

			<ul class="mt-6 space-y-3">
				{#each features as feature}
					<li class="flex items-start gap-2.5 text-[15px]" style="color: var(--text-primary);">
						<svg
							width="18"
							height="18"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2.5"
							stroke-linecap="round"
							stroke-linejoin="round"
							class="mt-0.5 shrink-0"
							style="color: var(--accent);"
							aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg
						>
						{feature}
					</li>
				{/each}
			</ul>

			<a href={data.playUrl} class="mt-8 inline-block" rel="noopener">
				<img
					src="/media/app/google-play-badge.png"
					alt="Get it on Google Play"
					width="646"
					height="250"
					class="h-[72px] w-auto -ml-3"
				/>
			</a>
		</div>

		{#if data.device === 'desktop'}
			<div
				class="mt-10 md:mt-24 shrink-0 rounded-2xl p-5 text-center"
				style="background: var(--card-bg); border: 1px solid var(--card-border);"
			>
				<img
					src="/media/app/monierate-app-qr.svg"
					alt="QR code to get the {MONIERATE_APP_NAME}"
					width="180"
					height="180"
					class="mx-auto h-[180px] w-[180px] rounded-lg bg-white"
				/>
				<p
					class="mt-3 inline-flex items-center gap-1.5 text-sm"
					style="color: var(--text-secondary);"
				>
					<AndroidIcon size={14} />
					Scan with your Android phone
				</p>
			</div>
		{/if}
	</div>
</section>
