export const KNOWN_BASES = ['usd', 'usdt', 'usdc', 'btc'];

// Crypto / stablecoin bases (everything in KNOWN_BASES except fiat `usd`).
// Used to hide crypto-only categories (on/off-ramp, virtual card) on fiat pairs.
export const CRYPTO_BASES = ['usdt', 'usdc', 'btc'];

export const isCryptoBase = (base: string): boolean => CRYPTO_BASES.includes(base.toLowerCase());

export const DEFAULT_BASE = 'USDT';

// The local currencies the site can be viewed in, in picker order. A visitor
// whose country (Cloudflare's cf-ipcountry) uses one of these sees it by default;
// everyone else gets NGN. Adding a currency here is all it takes to serve a new
// country, provided the currency-api has <base><quote> pairs for it.
export const AVAILABLE_QUOTE_CURRENCIES = ['NGN', 'KES', 'TZS', 'GHS', 'ZAR', 'EUR'] as const;

// The country each quote currency belongs to, as used in /{country}/ussd-codes
// and /{country}/swift-codes. EUR has no single country (and no code pages),
// so its footer links fall back to Nigeria's.
export const QUOTE_HOME_COUNTRY: Record<string, string> = {
	NGN: 'ng',
	KES: 'ke',
	TZS: 'tz',
	GHS: 'gh',
	ZAR: 'za'
};

// KES, GHS and ZAR only have USDT liquidity; NGN supports all bases. EUR is
// USDT only too: the euro view is USDT/EUR from exchange spot books, and USD/EUR
// is not the same market there (USDT trades a little under the dollar). TZS has
// both: SenjaroPay and the remittance apps quote the dollar itself.
export const QUOTE_SUPPORTED_BASES: Record<string, string[]> = {
	NGN: ['USDT', 'USD', 'USDC', 'BTC'],
	KES: ['USDT'],
	TZS: ['USDT', 'USD'],
	GHS: ['USDT'],
	ZAR: ['USDT'],
	EUR: ['USDT'],
};

// Pairs a market's homepage links to although they are quoted in a neighbour's
// currency, which its base tabs can't reach: KES/TZS is how the shillings are
// quoted against each other in Kenya as well as Tanzania.
export const NEIGHBOUR_PAIRS: Record<string, { base: string; quote: string }[]> = {
	KES: [{ base: 'KES', quote: 'TZS' }]
};

// The default base for a given quote — the first base in that quote's supported
// list (USDT for every current quote). Used by the historical pages so a pair
// always resolves to e.g. USDT/NGN and resets to the first base on quote switch.
export function defaultBaseForQuote(quote: string): string {
	const supported = QUOTE_SUPPORTED_BASES[quote.toUpperCase()] ?? [DEFAULT_BASE];
	return supported[0] ?? DEFAULT_BASE;
}

export const CURRENCY_SYMBOLS: Record<string, string> = {
	ngn: '₦',
	kes: 'KSh',
	ghs: '₵',
	tzs: 'TSh',
	ugx: 'USh',
	zar: 'R',
	usd: '$',
	eur: '€',
	gbp: '£',
	btc: '₿',
	usdt: '$',
	usdc: '$',
	usde: '$',
	cad: 'C$',
	aud: 'A$',

	// Added for the global converter: without a symbol the conversion table renders
	// bare numbers, which reads as unitless rather than as yen. Only currencies with
	// a symbol in genuinely common use — the rest correctly fall back to their code,
	// which is what `moneyWithUnit` expects. `CN¥` rather than `¥` so the yuan and
	// the yen cannot be mistaken for each other on a CNY/JPY page.
	jpy: '¥',
	cny: 'CN¥',
	inr: '₹',
	krw: '₩',
	brl: 'R$',
	php: '₱',
	thb: '฿',
	vnd: '₫',
	try: '₺',
	rub: '₽',
	ils: '₪',
	pln: 'zł',
	nzd: 'NZ$',
	hkd: 'HK$',
	mxn: 'Mex$',
	ars: 'ARS$',
	clp: 'CLP$',
	cop: 'COP$',
	twd: 'NT$',
	pkr: '₨',
	lkr: '₨',
	bdt: '৳',
	egp: 'E£',
};
