// Providers whose code has changed, from the old code to the new one, in step
// with RENAMED_CHANGERS in monierate-currency-api. These links have been shared
// and indexed, so keep an entry even after the APIs drop the old code.
const RENAMED_PROVIDERS: Record<string, string> = {
	senjaro: 'senjaropay' // renamed 2026-11-30
};

// The pages that name a provider in their path, and whatever follows it:
// /exchanges/x, /converter/x, /markets/providers/x and /markets/usdtzs/x.
const PROVIDER_PATH = /^(\/(?:exchanges|converter|markets\/[^/]+)\/)([^/]+)(\/.*)?$/;

/** Where a page under a provider's old code has moved to, or null. */
export function renamedProviderPath(pathname: string): string | null {
	const match = PROVIDER_PATH.exec(pathname);
	if (!match) return null;

	const [, before, code, after = ''] = match;
	const renamed = Object.entries(RENAMED_PROVIDERS).find(([old]) => old === code.toLowerCase());
	return renamed ? `${before}${renamed[1]}${after}` : null;
}
