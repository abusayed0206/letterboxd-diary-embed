import { getHtml, getRaw } from './letterboxd/letterboxd-helper';

export interface Env {
	letterboxd_diary_cache: KVNamespace;
	referer_log: KVNamespace;
}

function textResponse(message: string, status: number): Response {
	return new Response(message, {
		status,
		headers: {
			'Content-Type': 'text/plain;charset=UTF-8',
			'Access-Control-Allow-Origin': '*',
		},
	});
}

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		const { searchParams } = new URL(request.url);
		if (searchParams.get('myip')) {
			const [ipv4, ipv6] = await Promise.all([
				fetch('https://api.ipify.org?format=json'),
				fetch('https://api64.ipify.org?format=json'),
			]);
			return Response.json({
				ipv4: (await ipv4.json<{ ip: string }>()).ip,
				ipv6: (await ipv6.json<{ ip: string }>()).ip,
			});
		}

		const username = searchParams.get('username');
		if (!username) return textResponse('400. Request missing Letterboxd username.', 400);
		if (!/^[a-z0-9_]+$/i.test(username)) return textResponse('400. Invalid Letterboxd username.', 400);

		const test = searchParams.get('test') === 'false';
		const cache = !test && searchParams.get('nocache') !== 'false';
		const raw = searchParams.get('raw') === 'true';
		const cacheKey = `html:v2:${username}`;
		let html = cache && !raw ? await env.letterboxd_diary_cache.get(cacheKey) : null;

		if (html === null) {
			try {
				if (raw) {
					return new Response(JSON.stringify(await getRaw(username), null, 2), {
						headers: { 'Content-Type': 'application/json;charset=UTF-8' },
					});
				}
				html = await getHtml(username, test);
			} catch (error) {
				if (error instanceof Error && error.message.startsWith('No RSS feed found')) {
					return textResponse('404. Letterboxd username not found.', 404);
				}
				console.error('Letterboxd feed request failed', error);
				return textResponse('502. Could not load the Letterboxd feed.', 502);
			}

			if (cache) {
				await env.letterboxd_diary_cache.put(cacheKey, html, { expirationTtl: 3600 });
				const referer = request.headers.get('referer');
				if (referer && new TextEncoder().encode(referer).length <= 512) {
					await env.referer_log.put(referer, 'true');
				}
			}
		}

		return new Response(html, {
			headers: {
				'Content-Type': 'text/html;charset=UTF-8',
				'Access-Control-Allow-Origin': '*',
			},
		});
	},
};
