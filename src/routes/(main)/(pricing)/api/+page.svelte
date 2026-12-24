<script lang="ts">
	import ApiHero from '$lib/components/api/ApiHero.svelte';
	import ApiCodeDemo from '$lib/components/api/ApiCodeDemo.svelte';
	import ApiFeatures from '$lib/components/api/ApiFeatures.svelte';
	import ApiPricing from '$lib/components/api/ApiPricing.svelte';
	import ApiFaq from '$lib/components/api/ApiFaq.svelte';
	import ApiCta from '$lib/components/api/ApiCta.svelte';

	export let data: any;

	const faqExtra = [
		{
			q: 'Can I use Monierate in Claude, ChatGPT or other AI assistants?',
			a: 'Yes. In Claude, search for Monierate in the connector directory. In ChatGPT, Cursor or any other MCP client, add our server at https://mcp.monierate.xyz/mcp. Sign in, then ask for rates in plain language. Calls are billed like normal API requests.'
		}
	];
</script>

<svelte:head>
	<title>Monierate Currency Rates API – Real-time NGN Exchange Rates</title>
	<meta
		name="description"
		content="Integrate real-time NGN stablecoin exchange rates and historical data into your app. Simple REST API, 90+ providers, free to start."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:title" content="Monierate Currency Rates API" />
	<meta
		property="og:description"
		content="Real-time NGN exchange rates from 90+ providers. Historical data and an analytics dashboard. Free to start."
	/>
	<meta property="og:url" content="https://monierate.com/api" />
	<meta property="og:image" content="https://monierate.com/monierate-og-image.png" />
</svelte:head>

<ApiHero />
<ApiCodeDemo />
<ApiFeatures />
<ApiPricing pageData={data} />
<ApiFaq extra={faqExtra} />
<ApiCta />
