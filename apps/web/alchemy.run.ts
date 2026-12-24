import * as Cloudflare from '@alchemy.run/cloudflare';
import * as Alchemy from 'alchemy';
import * as Effect from 'effect/Effect';

export const Website = Cloudflare.Website.SvelteKit('Website');

export default Alchemy.Stack(
	'Dukat',
	{
		providers: Cloudflare.providers(),
		state: Cloudflare.state()
	},
	Effect.gen(function* () {
		const website = yield* Website;
		return { url: website.url };
	})
);
