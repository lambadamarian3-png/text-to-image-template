export default {
	async fetch(_request: Request, env: Env): Promise<Response> {
		const inputs = {
			prompt: "cyberpunk cat",
		} satisfies AiTextToImageInput;

		const response =
			await env.AI.run<"@cf/black-forest-labs/flux-2-klein-9b">(
				"@cf/black-forest-labs/flux-2-klein-9b",
				inputs,
			);

		return new Response(response, {
			headers: {
				"content-type": "image/png",
			},
		});
	},
} satisfies ExportedHandler<Env>;
