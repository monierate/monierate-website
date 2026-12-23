<script lang="ts">
	// The bar fixed to the bottom of every page, inviting visitors to the
	// Monierate App. It replaces the Monierate Pro bar.
	//
	// It only appears once the page is in the browser: it needs the dismiss
	// cookie and the phone's system, and a fixed bar showing a moment later
	// moves nothing on the page. The app is Android only for now, so iPhones
	// don't get it, and it stays off the /app page itself.
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { getCookie, setCookie } from '$lib/functions';
	import { appDevice, monierateAppLink, MONIERATE_APP_NAME } from '$lib/utils/monierateApp';
	import AndroidIcon from './AndroidIcon.svelte';

	const COOKIE = 'monierate_app_bar';
	const DISMISS_DAYS = 7;

	let ready = $state(false);
	let dismissed = $state(false);
	const visible = $derived(ready && !dismissed && page.url.pathname !== '/app');

	onMount(() => {
		dismissed = getCookie(COOKIE) != null;
		ready = appDevice(navigator.userAgent) !== 'ios';
	});

	function dismiss() {
		dismissed = true;
		setCookie(COOKIE, 'hide', DISMISS_DAYS);
	}
</script>

{#if visible}
	<div class="fixed inset-x-0 bottom-0 z-50 pb-2 sm:pb-5">
		<div class="mx-auto w-[95%] md:w-[500px] px-2 sm:px-0">
			<div
				class="flex items-center gap-2 sm:gap-3 rounded-xl p-2 sm:p-3 shadow-lg"
				style="background: var(--card-bg); border: 1px solid var(--card-border);"
			>
				<button
					onclick={dismiss}
					type="button"
					class="shrink-0 -mr-1 rounded-md p-1 text-gray-400 hover:text-gray-600 focus:outline-none dark:hover:text-gray-200"
				>
					<span class="sr-only">Dismiss</span>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						viewBox="0 0 20 20"
						fill="currentColor"
						aria-hidden="true"
						class="h-4 w-4"
					>
						<path
							fill-rule="evenodd"
							d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
							clip-rule="evenodd"
						/>
					</svg>
				</button>
				<img
					src="/media/app/monierate-app-icon.png"
					alt=""
					width="44"
					height="44"
					class="h-9 w-9 sm:h-10 sm:w-10 shrink-0 rounded-xl"
					loading="lazy"
				/>
				<div class="min-w-0 flex-1">
					<p class="truncate text-sm font-semibold text-gray-900 dark:text-white">
						{MONIERATE_APP_NAME}
					</p>
					<p class="truncate text-[11px] sm:text-xs text-gray-500 dark:text-gray-400">
						Today's rates, now on Android
					</p>
				</div>
				<!-- A full page load, so /app can send Android phones straight to Google Play. -->
				<a
					href={monierateAppLink('banner')}
					data-sveltekit-reload
					class="shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-semibold text-white hover:bg-blue-700 focus:outline-none"
				>
					<AndroidIcon size={14} />
					Get it
				</a>
			</div>
		</div>
	</div>
{/if}
