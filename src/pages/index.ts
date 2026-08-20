import type { APIRoute } from "astro";

export const GET: APIRoute = ({ redirect }) => {
	return redirect("https://discord.gg/g4Tr5H4uH8", 307);
};
