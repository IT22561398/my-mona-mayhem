import type { APIRoute } from 'astro';

export const prerender = false;

// In-memory cache: { [username]: { data, expiresAt } }
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes
const cache = new Map();

export const GET: APIRoute = async ({ params }) => {
	const username = params.username?.toString().trim();
	if (!username || !/^[a-zA-Z0-9-]{1,39}$/.test(username)) {
		return new Response(JSON.stringify({ error: 'Invalid or missing username' }), {
			status: 400,
			headers: { 'Content-Type': 'application/json' },
		});
	}

	// Check cache
	const cached = cache.get(username);
	const now = Date.now();
	if (cached && cached.expiresAt > now) {
		return new Response(JSON.stringify(cached.data), {
			status: 200,
			headers: {
				'Content-Type': 'application/json',
				'X-Cache': 'HIT',
				'Cache-Control': `public, max-age=${CACHE_TTL_MS / 1000}`,
			},
		});
	}

	// Fetch from GitHub
	let githubRes;
	try {
		githubRes = await fetch(`https://github.com/${encodeURIComponent(username)}.contribs`, {
			headers: { 'Accept': 'application/json' },
			timeout: 8000,
		});
	} catch (err) {
		return new Response(JSON.stringify({ error: 'Failed to fetch from GitHub' }), {
			status: 502,
			headers: { 'Content-Type': 'application/json' },
		});
	}

	if (!githubRes.ok) {
		const status = githubRes.status === 404 ? 404 : 502;
		return new Response(JSON.stringify({ error: `GitHub returned status ${githubRes.status}` }), {
			status,
			headers: { 'Content-Type': 'application/json' },
		});
	}

	let data;
	try {
		data = await githubRes.json();
	} catch (err) {
		return new Response(JSON.stringify({ error: 'Invalid JSON from GitHub' }), {
			status: 502,
			headers: { 'Content-Type': 'application/json' },
		});
	}

	// Store in cache
	cache.set(username, {
		data,
		expiresAt: now + CACHE_TTL_MS,
	});

	return new Response(JSON.stringify(data), {
		status: 200,
		headers: {
			'Content-Type': 'application/json',
			'X-Cache': 'MISS',
			'Cache-Control': `public, max-age=${CACHE_TTL_MS / 1000}`,
		},
	});
};
