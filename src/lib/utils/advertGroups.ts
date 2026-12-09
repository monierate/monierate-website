// Adverts in one slot that share a `group` (in src/data/adverts.json) take turns
// as a single advert: each page load shows only one of them, in the place where
// the group's first advert is listed. Across the slots on screen at once, the
// members are dealt out so they differ: with two HyperFX adverts and two slots
// (one at the top, one at the bottom), each slot shows a different one, and
// which goes where is random.

type Grouped = { group?: string; url?: string; image?: string };

// How many slots on screen are showing each advert right now.
const inUse = new Map<string, number>();

const keyOf = (ad: Grouped) => `${ad.url}|${ad.image}`;
const uses = (ad: Grouped) => inUse.get(keyOf(ad)) ?? 0;

// Each group becomes its first member, so the server render and the first
// client render agree. Claim on the client to deal out the real picks.
export function firstOfGroups<T extends Grouped>(ads: T[]): T[] {
	const seen = new Set<string>();
	return ads.filter((ad) => {
		if (!ad.group) return true;
		if (seen.has(ad.group)) return false;
		seen.add(ad.group);
		return true;
	});
}

export function membersByGroup<T extends Grouped>(ads: T[]): Map<string, T[]> {
	const members = new Map<string, T[]>();
	for (const ad of ads) {
		if (ad.group) members.set(ad.group, [...(members.get(ad.group) ?? []), ad]);
	}
	return members;
}

// Picks a random member among those the fewest slots are showing, and counts it
// as shown until release() is called.
export function claimMember<T extends Grouped>(members: T[]): { ad: T; release: () => void } {
	const fewest = Math.min(...members.map(uses));
	const free = members.filter((m) => uses(m) === fewest);
	const ad = free[Math.floor(Math.random() * free.length)];
	const key = keyOf(ad);
	inUse.set(key, uses(ad) + 1);

	let released = false;
	return {
		ad,
		release: () => {
			if (released) return;
			released = true;
			const left = (inUse.get(key) ?? 1) - 1;
			if (left > 0) inUse.set(key, left);
			else inUse.delete(key);
		}
	};
}

// One advert per group for a whole slot, each claimed as above. Call release()
// when the slot leaves the page so other slots can show those adverts.
export function claimFromGroups<T extends Grouped>(ads: T[]): { ads: T[]; release: () => void } {
	const members = membersByGroup(ads);
	const releases: (() => void)[] = [];
	const picked = firstOfGroups(ads).map((ad) => {
		if (!ad.group) return ad;
		const claim = claimMember(members.get(ad.group)!);
		releases.push(claim.release);
		return claim.ad;
	});
	return { ads: picked, release: () => releases.forEach((r) => r()) };
}
