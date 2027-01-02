import { describe, expect, test } from "bun:test";
import { existsSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { cards, games, manifest } from "../hub/src/data/games";

const root = join(import.meta.dir, "..");
const exists = (path: string) => existsSync(join(root, path));

const all = cards(exists);
const live = all.filter((card) => card.href !== undefined);
const planned = all.filter((card) => card.href === undefined);
const titles = (list: typeof all) => list.map((card) => card.title);

describe("hub games", () => {
	test("five games are live and three are planned", () => {
		expect(titles(live)).toEqual(["dungeon-walk", "bestiary", "arena", "loot", "progress"]);
		expect(titles(planned)).toEqual(["boss", "hub", "main"]);
	});

	test("every live card links to a folder that exists", () => {
		expect(live.map((card) => card.href)).toEqual(titles(live).map((slug) => `/${slug}/`));
		expect(titles(live).filter((slug) => !exists(dirname(manifest(slug))))).toEqual([]);
	});

	test("every subsystem folder has an entry", () => {
		const folders = readdirSync(join(root, "subsystems"), { withFileTypes: true })
			.filter((entry) => entry.isDirectory())
			.map((entry) => entry.name);
		const listed = games.map((game) => game.slug);
		expect(folders.filter((folder) => !listed.includes(folder))).toEqual([]);
	});

	test("games are listed live first, dungeon-walk leading and the full game last", () => {
		expect(games.map((game) => game.slug)).toEqual([
			"dungeon-walk",
			"bestiary",
			"arena",
			"loot",
			"progress",
			"boss",
			"hub",
			"main",
		]);
	});
});
