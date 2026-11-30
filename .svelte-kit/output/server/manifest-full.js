export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set(["assets/about.svg","assets/arrow-up-right.svg","assets/briefcase.svg","assets/bullet-handle.svg","assets/card-lg.svg","assets/card.svg","assets/caret-down.svg","assets/chevron-down.svg","assets/chevron-up.svg","assets/close.svg","assets/cloud.svg","assets/code.svg","assets/doc-lines.svg","assets/dots-v.svg","assets/download.svg","assets/ellipsis.svg","assets/fit-page.svg","assets/folder.svg","assets/globe-lg.svg","assets/globe.svg","assets/grip.svg","assets/id-card.svg","assets/keyboard.svg","assets/link-lg.svg","assets/logo.svg","assets/mail-lg.svg","assets/mail.svg","assets/minus.svg","assets/moon.svg","assets/mortarboard.svg","assets/phone-lg.svg","assets/phone.svg","assets/pin-lg.svg","assets/pin.svg","assets/plus-md.svg","assets/plus-sm.svg","assets/plus-xs.svg","assets/search.svg","assets/sliders.svg","assets/split.svg","assets/tabbed.svg","assets/user.svg","assets/zoom.svg","fonts/DMSans-Variable.woff2","fonts/GeistMono-Variable.ttf","fonts/InstrumentSans-Variable.ttf","fonts/InstrumentSerif-Regular.ttf"]),
	mimeTypes: {".svg":"image/svg+xml",".woff2":"font/woff2",".ttf":"font/ttf"},
	_: {
		client: {start:"_app/immutable/entry/start.DrrIoou1.js",app:"_app/immutable/entry/app.CNTYVDdP.js",imports:["_app/immutable/entry/start.DrrIoou1.js","_app/immutable/chunks/DDBLag7e.js","_app/immutable/chunks/BnEwB6b9.js","_app/immutable/entry/app.CNTYVDdP.js","_app/immutable/chunks/BnEwB6b9.js","_app/immutable/chunks/iVWqym0O.js","_app/immutable/chunks/BkibTe3v.js","_app/immutable/chunks/CHgMiTWK.js","_app/immutable/chunks/CvXV6KLc.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./nodes/0.js')),
			__memo(() => import('./nodes/1.js')),
			__memo(() => import('./nodes/2.js')),
			__memo(() => import('./nodes/3.js'))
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
				id: "/templates",
				pattern: /^\/templates\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 3 },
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
