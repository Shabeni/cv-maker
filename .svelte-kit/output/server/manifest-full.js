export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set(["assets/about.svg","assets/arrow-up-right.svg","assets/briefcase.svg","assets/bullet-handle.svg","assets/card-lg.svg","assets/card.svg","assets/caret-down.svg","assets/chevron-down.svg","assets/chevron-up.svg","assets/close.svg","assets/cloud.svg","assets/code.svg","assets/doc-lines.svg","assets/dots-v.svg","assets/download.svg","assets/ellipsis.svg","assets/fit-page.svg","assets/folder.svg","assets/globe-lg.svg","assets/globe.svg","assets/grip.svg","assets/id-card.svg","assets/keyboard.svg","assets/link-lg.svg","assets/logo.svg","assets/mail-lg.svg","assets/mail.svg","assets/minus.svg","assets/moon.svg","assets/mortarboard.svg","assets/phone-lg.svg","assets/phone.svg","assets/pin-lg.svg","assets/pin.svg","assets/plus-md.svg","assets/plus-sm.svg","assets/plus-xs.svg","assets/search.svg","assets/sliders.svg","assets/split.svg","assets/tabbed.svg","assets/user.svg","assets/zoom.svg","fonts/ArimaMadurai-Bold.ttf","fonts/DMSans-Variable.woff2","fonts/GeistMono-Variable.ttf","fonts/InstrumentSans-Variable.ttf","fonts/InstrumentSerif-Regular.ttf","fonts/Mulish-Italic-Variable.ttf","fonts/Mulish-Variable.ttf","fonts/Syne-Variable.woff2","templates/aurora-bg.jpg","templates/aurora.png","templates/azure.png","templates/default.png","templates/minimal.png","templates/tile.png"]),
	mimeTypes: {".svg":"image/svg+xml",".ttf":"font/ttf",".woff2":"font/woff2",".jpg":"image/jpeg",".png":"image/png"},
	_: {
		client: {start:"_app/immutable/entry/start.BOT_t7HY.js",app:"_app/immutable/entry/app.C2xOFloO.js",imports:["_app/immutable/entry/start.BOT_t7HY.js","_app/immutable/chunks/LK-bOwFe.js","_app/immutable/chunks/hWYsvJ1h.js","_app/immutable/entry/app.C2xOFloO.js","_app/immutable/chunks/hWYsvJ1h.js","_app/immutable/chunks/BO6fjl1h.js","_app/immutable/chunks/5MqMc_ex.js","_app/immutable/chunks/C8UmhqKu.js","_app/immutable/chunks/CEKXNYwQ.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./nodes/0.js')),
			__memo(() => import('./nodes/1.js')),
			__memo(() => import('./nodes/2.js')),
			__memo(() => import('./nodes/3.js')),
			__memo(() => import('./nodes/4.js'))
		],
		remotes: {
			
		},
		routes: [
			{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 2 },
				endpoint: null
			},
			{
				id: "/print",
				pattern: /^\/print\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 3 },
				endpoint: null
			},
			{
				id: "/templates",
				pattern: /^\/templates\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 4 },
				endpoint: null
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
