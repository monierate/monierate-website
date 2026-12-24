<script lang="ts">
	const features = [
		{
			title: 'Real-time rates, 90+ providers',
			body: 'Live NGN rates from Binance P2P, Bybit, Luno, Quidax, and dozens more — updated continuously.',
			icon: 'M13 2 3 14h9l-1 8 10-12h-9l1-8z'
		},
		{
			title: 'Historical data exports',
			body: 'Pull years of rate history via API or download as CSV — for backtesting, compliance, and reporting.',
			icon: 'M3 3h18v4H3zM3 10h18v4H3zM3 17h18v4H3z'
		},
		{
			title: 'Multiple rate markets',
			body: 'Official, mid-market, and parallel market rates — all from a single endpoint.',
			icon: 'M18 20V10M12 20V4M6 20v-6'
		},
		{
			title: 'Simple REST API',
			body: 'Standard JSON, predictable pagination, and full docs on Apidog. First call in minutes.',
			icon: 'M16 18 22 12 16 6M8 6 2 12 8 18'
		},
		{
			title: 'Dashboard included free',
			body: 'Market Insight and Analytics Dashboard access is free on every plan, always.',
			icon: 'M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z'
		},
		{
			title: 'Works in your AI assistant',
			body: 'Find Monierate in Claude’s connector directory, or add our MCP server to ChatGPT and Cursor.',
			icon: 'M12 2a4 4 0 0 1 4 4v1h1a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-7a3 3 0 0 1 3-3h1V6a4 4 0 0 1 4-4zM9 13h.01M15 13h.01'
		}
	];
</script>

<div>
	<div class="container py-14">
		<div class="text-center mb-8">
			<h2 class="text-2xl font-bold mb-2">What you get</h2>
			<p class="text-sm max-w-md mx-auto" style="color: var(--text-secondary);">
				Everything you need to build FX-aware apps on Nigerian markets.
			</p>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-w-5xl mx-auto">
			{#each features as f}
				<div class="card p-5">
					<div class="w-8 h-8 rounded-lg flex items-center justify-center mb-3" style="background: var(--accent-light);">
						<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
							<path d={f.icon} />
						</svg>
					</div>
					<div class="font-head text-[13px] font-semibold mb-1" style="color: var(--text-primary);">{f.title}</div>
					<div class="text-[12px] leading-relaxed" style="color: var(--text-secondary);">{f.body}</div>
				</div>
			{/each}
		</div>
	</div>
</div>
