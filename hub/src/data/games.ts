import type { DocsLink } from "@f0rbit/ui/landing/href";

type Game = {
	readonly slug: string;
	readonly description: string;
	readonly note?: string;
	readonly guide?: DocsLink;
};

const forge = (label: string, path: string): DocsLink => ({
	label: `Forge · ${label}`,
	href: `https://f0rbit.github.io/forge/${path}/`,
});

export const games: readonly Game[] = [
	{
		slug: "dungeon-walk",
		description: "Procedurally generated floors with shadow-cast FOV. Walk the dungeon, find the staircase, descend.",
		guide: forge("Line of sight", "grid/line-of-sight"),
	},
	{
		slug: "bestiary",
		description: "Five enemy archetypes — chaser, patroller, ranged, summoner, idle. Survive 60 seconds.",
		guide: forge("Move tile", "grid/move-tile"),
	},
	{
		slug: "arena",
		description: "Tactile combat with hitstop, camera shake, particles, sprite flash. Three waves of chasers.",
		guide: forge("Camera modes", "pixi/camera-modes"),
	},
	{
		slug: "loot",
		description: "Pickups, inventory grid, equipment slots, composed stat modifiers, snapshot round-trip.",
		guide: forge("Snapshotter", "storage/snapshotter"),
	},
	{
		slug: "progress",
		description: "XP and levels, perks, save/load via engine_store. Palette commands for dev.",
		guide: forge("EngineStore", "storage/engine-store"),
	},
	{
		slug: "boss",
		description: "Three-phase scripted boss fight. Telegraphed slams, projectile spirals, summoned adds.",
	},
	{
		slug: "hub",
		description: "Persistent home base. NPCs, dialogue trees, a graveyard of past runs.",
	},
	{
		slug: "main",
		note: "full game",
		description:
			"The composed game. Hub between runs, descend procedural floors, fight, level up, beat the boss every fifth, ascend or die. Coming after subsystems.",
	},
];

/** The file, from the repo root, whose presence makes a game playable. */
export const manifest = (slug: string): string =>
	slug === "main" ? "main/package.json" : `subsystems/${slug}/package.json`;

export const cards = (built: (path: string) => boolean) =>
	games.map(({ slug, description, note, guide }) => ({
		title: slug,
		detail: description,
		note,
		guide,
		href: built(manifest(slug)) ? `/${slug}/` : undefined,
	}));
