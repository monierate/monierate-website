<script lang="ts">
	// Google's official "Get it on Google Play" badge (564×168, margin trimmed;
	// keep some space around it). Google asks that it link to the app's Play
	// listing, so it does, tagged with where it was clicked.
	import { monierateAppPlayUrl, type AppLinkSource } from '$lib/utils/monierateApp';

	let {
		source,
		height = 40,
		class: className = ''
	}: { source: AppLinkSource; height?: number; class?: string } = $props();

	const width = $derived(Math.round((height * 564) / 168));
</script>

<a href={monierateAppPlayUrl(source)} rel="noopener" class="inline-block shrink-0 {className}">
	<img
		src="/media/app/google-play-badge.png"
		alt="Get it on Google Play"
		{width}
		{height}
		style="height: {height}px; width: {width}px;"
	/>
</a>
