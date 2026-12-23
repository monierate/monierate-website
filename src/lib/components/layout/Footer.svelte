<script lang="ts">
	import { ACCOUNT_URL, BOOKING_URL } from '$lib/config';
	import type { FooterProvider } from '$lib/server/footerProviders';
	import { monierateAppLink, MONIERATE_APP_NAME } from '$lib/utils/monierateApp';
	import AndroidIcon from '$lib/components/monierate-app/AndroidIcon.svelte';

	// The visitor's region: its index contributors, and its country's code pages.
	// Built in the layout's server load (see $lib/server/footerProviders).
	export let providers: FooterProvider[] = [];
	export let country: string = 'ng';

	let year = new Date().getFullYear();
</script>

<footer class="pt-16 pb-8 mt-8 text-gray-500 dark:text-gray-300">
	<div class="container mx-auto block md:flex justify-between item-center">
		<div class="w-full md:w-[30%]">
			{#if providers.length}
				<h3 class="font-bold">Currency converter</h3>
				<ul class="py-4 converter-list">
					{#each providers as provider (provider.href)}
						<li>
							<a href={provider.href}>{provider.label}</a>
						</li>
					{/each}
				</ul>
			{/if}
		</div>
		<div class="w-full md:w-[30%]">
			<h3 class="font-bold">Tools</h3>
			<ul class="py-4 converter-list">
				<li><a href="/api">Currency API</a></li>
				<li><a href="/converter">Currency Converter</a></li>
				<li><a href="/{country}/ussd-codes">Bank USSD Codes</a></li>
				<li><a href="/{country}/swift-codes">SWIFT Codes</a></li>
			</ul>

			<h3 class="font-bold">Company</h3>
			<ul class="py-4 converter-list">
				<li>
					<a href={BOOKING_URL} target="_blank" rel="noopener">Promote</a>
				</li>
				<li><a href="/list-your-platform">List your platform</a></li>
				<li><a href="/policy/terms">Terms of use</a></li>
				<li><a href="/policy/data">Privacy Policy</a></li>
				<li><a href="/company/invest">Investors</a></li>
			</ul>
		</div>
		<div class="w-full md:w-[40%]">
			<span class="block mb-8">
				<h3 class="font-bold block mb-2 text-gray-800 dark:text-gray-300">Contacts</h3>
				<span class="font-bold text-xl block mb-2 text-gray-800 dark:text-gray-300"
					>hello@monierate.com</span
				>
			</span>

			<span class="block mb-8">
				<h3 class="font-bold block mb-3 text-gray-800 dark:text-gray-300">{MONIERATE_APP_NAME}</h3>
				<!-- A full page load, so /app can send Android phones straight to Google Play. -->
				<a
					href={monierateAppLink('footer')}
					data-sveltekit-reload
					class="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold no-underline transition-colors hover:bg-[var(--table-hover)]"
					style="background: var(--card-bg); border: 1px solid var(--card-border); color: var(--text-primary);"
				>
					<AndroidIcon size={18} class="text-[#34A853]" />
					Download for Android
				</a>
			</span>

			<span class="block mb-8">
				<ul class="flex justify-left mt-5 space-x-5">
					<li>
						<a
							href="https://x.com/monierate"
							title="x.com"
							class="text-gray-500 hover:text-gray-900 dark:hover:text-white dark:text-gray-400"
						>
							<!-- X -->
							<span class="[&>svg]:h-5 [&>svg]:w-5">
								<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 512 512">
									<path
										d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"
									/>
								</svg>
							</span>
						</a>
					</li>

					<li>
						<a
							href="https://www.tiktok.com/@monierate"
							title="tiktok.com"
							class="text-gray-500 hover:text-gray-900 dark:hover:text-white dark:text-gray-400"
						>
							<!-- X -->
							<span class="[&>svg]:h-5 [&>svg]:w-5">
								<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 448 512">
									<path
										d="M448 209.9a210.1 210.1 0 0 1 -122.8-39.3V349.4A162.6 162.6 0 1 1 185 188.3V278.2a74.6 74.6 0 1 0 52.2 71.2V0l88 0a121.2 121.2 0 0 0 1.9 22.2h0A122.2 122.2 0 0 0 381 102.4a121.4 121.4 0 0 0 67 20.1z"
									/>
								</svg>
							</span>
						</a>
					</li>

					<li>
						<a
							href="https://linkedin.com/company/monierate"
							title="linkedin.com"
							class="text-gray-500 hover:text-gray-900 dark:hover:text-white dark:text-gray-400"
						>
							<!-- Linkedin -->
							<span class="[&>svg]:h-5 [&>svg]:w-5">
								<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 448 512">
									<path
										d="M100.3 448H7.4V148.9h92.9zM53.8 108.1C24.1 108.1 0 83.5 0 53.8a53.8 53.8 0 0 1 107.6 0c0 29.7-24.1 54.3-53.8 54.3zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z"
									/>
								</svg>
							</span>
						</a>
					</li>
				</ul>
			</span>

			<span class="block text-sm">
				&copy; {year}, Monierate.com.
			</span>

			<div class="mt-4">
				<p class="text-sm mb-4 text-gray-500 dark:text-gray-300">
					We aggregate the exchange rates from multiple market providers. This is for informational
					purposes only.
				</p>
				<p class="text-sm mb-4 text-gray-500 dark:text-gray-300">
					References made to third party names, logos and trademarks on this website are to identify
					corresponding goods and services that Monierate visitor can themselves exchange
					currencies. Unless otherwise specified, the trademark holders are not affiliated with
					Monierate, our products or website, and they do not sponsor or endorse Monierate services.
					Such references are included strictly as nominative fair use under applicable trademark
					law and remain fully the property of their respective trademark holders.
				</p>
				<p class="text-sm mb-4 text-gray-500 dark:text-gray-300">
					If you signup on <a href="{ACCOUNT_URL}/auth/signup" class="underline">Monierate Pro</a>,
					you understand and accept the
					<a href="/policy/data" class="underline">Monierate data policy</a>.
				</p>
			</div>
		</div>
	</div>
</footer>

<style>
	footer .converter-list {
		@apply py-4;
	}
	footer .converter-list li {
		@apply mb-4;
	}
	footer .converter-list a {
		@apply block text-sm text-gray-500 font-semibold;
	}
	/* Dark link colour written with :global, not `dark:` in @apply: Svelte scopes
	   the html.light-only / html.dark-only check inside the dark variant, so it
	   never matches and api-pricing (light by default) got the dark colour. */
	@media (prefers-color-scheme: dark) {
		:global(html:not(.light-only)) footer .converter-list a {
			@apply text-gray-300;
		}
	}
	:global(html.dark-only) footer .converter-list a {
		@apply text-gray-300;
	}
</style>
