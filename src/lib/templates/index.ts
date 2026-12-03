import type { Component } from "svelte";
import Default from "./default.svelte";
import Minimal from "./minimal.svelte";
import Tile from "./tile.svelte";

/** Hand-written templates, by id. Everything else is drawn by the config renderer. */
export const LEGACY_COMPONENTS: Record<string, Component> = {
  default: Default,
  minimal: Minimal,
  tile: Tile,
};
