
// this file is generated — do not edit it


declare module "svelte/elements" {
	export interface HTMLAttributes<T> {
		'data-sveltekit-keepfocus'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-noscroll'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-preload-code'?:
			| true
			| ''
			| 'eager'
			| 'viewport'
			| 'hover'
			| 'tap'
			| 'off'
			| undefined
			| null;
		'data-sveltekit-preload-data'?: true | '' | 'hover' | 'tap' | 'off' | undefined | null;
		'data-sveltekit-reload'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-replacestate'?: true | '' | 'off' | undefined | null;
	}
}

export {};


declare module "$app/types" {
	type MatcherParam<M> = M extends (param : string) => param is (infer U extends string) ? U : string;

	export interface AppTypes {
		RouteId(): "/" | "/print" | "/templates";
		RouteParams(): {
			
		};
		LayoutParams(): {
			"/": Record<string, never>;
			"/print": Record<string, never>;
			"/templates": Record<string, never>
		};
		Pathname(): "/" | "/print" | "/templates";
		ResolvedPathname(): `${"" | `/${string}`}${ReturnType<AppTypes['Pathname']>}`;
		Asset(): "/assets/about.svg" | "/assets/arrow-up-right.svg" | "/assets/briefcase.svg" | "/assets/bullet-handle.svg" | "/assets/card-lg.svg" | "/assets/card.svg" | "/assets/caret-down.svg" | "/assets/chevron-down.svg" | "/assets/chevron-up.svg" | "/assets/close.svg" | "/assets/cloud.svg" | "/assets/code.svg" | "/assets/doc-lines.svg" | "/assets/dots-v.svg" | "/assets/download.svg" | "/assets/ellipsis.svg" | "/assets/fit-page.svg" | "/assets/folder.svg" | "/assets/globe-lg.svg" | "/assets/globe.svg" | "/assets/grip.svg" | "/assets/id-card.svg" | "/assets/keyboard.svg" | "/assets/link-lg.svg" | "/assets/logo.svg" | "/assets/mail-lg.svg" | "/assets/mail.svg" | "/assets/minus.svg" | "/assets/moon.svg" | "/assets/mortarboard.svg" | "/assets/phone-lg.svg" | "/assets/phone.svg" | "/assets/pin-lg.svg" | "/assets/pin.svg" | "/assets/plus-md.svg" | "/assets/plus-sm.svg" | "/assets/plus-xs.svg" | "/assets/search.svg" | "/assets/sliders.svg" | "/assets/split.svg" | "/assets/tabbed.svg" | "/assets/user.svg" | "/assets/zoom.svg" | "/fonts/ArimaMadurai-Bold.ttf" | "/fonts/DMSans-Variable.woff2" | "/fonts/GeistMono-Variable.ttf" | "/fonts/InstrumentSans-Variable.ttf" | "/fonts/InstrumentSerif-Regular.ttf" | "/fonts/Mulish-Italic-Variable.ttf" | "/fonts/Mulish-Variable.ttf" | "/fonts/Syne-Variable.woff2" | "/templates/aurora-bg.jpg" | "/templates/aurora.png" | "/templates/azure.png" | "/templates/default.png" | "/templates/minimal.png" | "/templates/tile.png" | string & {};
	}
}