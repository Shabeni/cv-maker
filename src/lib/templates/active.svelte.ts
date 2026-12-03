import { page } from "$app/state";
import { resolveTemplate } from "./registry";

/** The template selected by `?theme=`; an unknown or invalid id gives Default. SSR-safe (no module state). */
export const activeTemplate = () => resolveTemplate(page.url.searchParams.get("theme"));
